
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Otp = require("../models/OtpModel");

const router = express.Router();

const OTP_EXPIRY_MINUTES =
    Number(process.env.OTP_EXPIRY_MINUTES) || 5;

const MAX_OTP_ATTEMPTS = 5;
const RESEND_DELAY_SECONDS = 30;

// POST /api/auth/request-otp
router.post("/request-otp", async (req, res) => {
    try {
        const { phone } = req.body;

        if (!phone || !/^\d{10}$/.test(String(phone))) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit Indian mobile number."
            });
        }

        const normalizedPhone = String(phone);

        const existingOtp = await Otp.findOne({
            phone: normalizedPhone
        });

        if (existingOtp) {
            const secondsSinceLastSent =
                (Date.now() - existingOtp.lastSentAt.getTime()) / 1000;

            if (secondsSinceLastSent < RESEND_DELAY_SECONDS) {
                return res.status(429).json({
                    success: false,
                    message: `Please wait ${Math.ceil(
                        RESEND_DELAY_SECONDS - secondsSinceLastSent
                    )} seconds before requesting another OTP.`
                });
            }
        }

        // Development testing only. This does not send an SMS.
        const otp = String(
            Math.floor(100000 + Math.random() * 900000)
        );

        const otpHash = await bcrypt.hash(otp, 10);

        await Otp.findOneAndUpdate(
            { phone: normalizedPhone },
            {
                phone: normalizedPhone,
                otpHash,
                expiresAt: new Date(
                    Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000
                ),
                attempts: 0,
                lastSentAt: new Date()
            },
            {
                upsert: true,
                new: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        const response = {
            success: true,
            message: "OTP generated for development testing."
        };

        if (process.env.NODE_ENV === "development") {
            response.testOtp = otp;
        }

        return res.status(200).json(response);
    } catch (error) {
        console.error("Request OTP error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to request OTP."
        });
    }
});

// POST /api/auth/verify-otp
router.post("/verify-otp", async (req, res) => {
    try {
        const { phone, otp } = req.body;

        if (!phone || !/^\d{10}$/.test(String(phone))) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit Indian mobile number."
            });
        }

        if (!otp || !/^\d{6}$/.test(String(otp))) {
            return res.status(400).json({
                success: false,
                message: "Enter the six-digit OTP."
            });
        }

        const normalizedPhone = String(phone);

        const otpRecord = await Otp.findOne({
            phone: normalizedPhone
        });

        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: "Request an OTP first."
            });
        }

        if (otpRecord.expiresAt.getTime() <= Date.now()) {
            await Otp.deleteOne({ _id: otpRecord._id });

            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP."
            });
        }

        if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
            await Otp.deleteOne({ _id: otpRecord._id });

            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts. Request a new OTP."
            });
        }

        const isOtpValid = await bcrypt.compare(
            String(otp),
            otpRecord.otpHash
        );

        if (!isOtpValid) {
            otpRecord.attempts += 1;
            await otpRecord.save();

            return res.status(400).json({
                success: false,
                message: "Incorrect OTP."
            });
        }

        // Delete the OTP after successful verification.
        await Otp.deleteOne({ _id: otpRecord._id });

        let user = await User.findOne({
            phone: normalizedPhone
        });

        if (!user) {
            user = await User.create({
                phone: normalizedPhone,
                isVerified: true
            });
        } else if (!user.isVerified) {
            user.isVerified = true;
            await user.save();
        }

        const profileCompleted = Boolean(
            user.name?.trim() && user.email?.trim()
        );

        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            success: true,
            message: "Phone number verified successfully.",
            token,
            user: {
                id: user._id,
                phone: user.phone,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified,
                profileCompleted
            }
        });
    } catch (error) {
        console.error("Verify OTP error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to verify OTP."
        });
    }
});

// PUT /api/auth/profile
router.put("/profile", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Please log in first."
            });
        }

        let decoded;

        try {
            decoded = jwt.verify(
                authHeader.slice(7),
                process.env.JWT_SECRET
            );
        } catch {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired login token. Please log in again."
            });
        }

        const { name, email } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name is required."
            });
        }

        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid email address."
            });
        }

        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        user.name = name.trim();
        user.email = email.trim().toLowerCase();

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile completed successfully.",
            user: {
                id: user._id,
                phone: user.phone,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified,
                profileCompleted: true
            }
        });
    } catch (error) {
        console.error("Complete profile error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to complete profile."
        });
    }
});

module.exports = router;
