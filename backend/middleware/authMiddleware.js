
const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function authenticateUser(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Please log in to continue."
            });
        }

        const token = authHeader.slice(7);

        let decoded;

        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired login token. Please log in again."
            });
        }

        if (!decoded.userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid login token."
            });
        }

        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found. Please log in again."
            });
        }

        req.user = user;

        next();
    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Authentication failed."
        });
    }
}

module.exports = authenticateUser;
