
import { useState } from "react";
import { X, Check } from "lucide-react";
import "./LoginModal.css";

const API_URL = "http://localhost:5000/api/auth";

export default function LoginModal({ onClose }) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleContinue(event) {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/request-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send OTP. Please try again.");
      }

      // Temporary development test: show the OTP returned by the backend.
      // The backend currently does not send a real SMS.
      if (data.testOtp) {
        alert(`OTP requested successfully!\nDevelopment OTP: ${data.testOtp}`);
      } else {
        alert("OTP requested successfully. Please check your phone.");
      }
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to the backend. Please check that it is running."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="login-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="login-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
      >
        <button
          className="login-close"
          type="button"
          onClick={onClose}
          aria-label="Close login"
        >
          <X size={27} strokeWidth={2} />
        </button>

        <div className="login-left">
          <img
            className="login-house-image"
            src="/images/login-house.svg"
            alt="House illustration"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <h2 id="login-title">Login/Sign up</h2>

          <ul className="login-benefits">
            <li>
              <Check size={17} />
              <span>Zero Brokerage.</span>
            </li>
            <li>
              <Check size={17} />
              <span>Thousands of new listings daily.</span>
            </li>
            <li>
              <Check size={17} />
              <span>100 Cr+ Brokerage saved monthly.</span>
            </li>
          </ul>
        </div>

        <div className="login-right">
          <h3>Enter phone to continue</h3>

          <form onSubmit={handleContinue}>
            <div className="phone-input">
              <span className="india-flag" aria-label="India">
                🇮🇳
              </span>

              <span className="country-code">+91</span>
              <span className="country-arrow">⌄</span>
              <span className="phone-divider" />

              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="Enter Mobile Number"
                value={phone}
                onChange={(event) => {
                  setPhone(
                    event.target.value.replace(/\D/g, "").slice(0, 10)
                  );
                  setError("");
                }}
                aria-label="Enter mobile number"
                maxLength={10}
                autoFocus
                disabled={loading}
              />
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              className="login-continue"
              type="submit"
              disabled={loading}
            >
              {loading ? "Please wait..." : "Continue"}
            </button>
          </form>

          <p className="login-terms">
            By clicking Continue, you agree to subscribe to NoBroker
            services, including updates and communications as per our{" "}
            <strong>Terms &amp; Conditions.</strong>
            <br />
            <br />
            For any issue/query please email{" "}
            <strong>assist@nobroker.in</strong>
          </p>
        </div>
      </section>
    </div>
  );
}
