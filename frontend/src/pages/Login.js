import { useState } from "react";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import "../css/Login.css";
import { fetchMe } from "../api";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const { profile } = useAuth();
  // ...after all your useState lines:
  
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setMessageType("");
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      await fetchMe();
      setMessage("Signed in successfully.");
      setMessageType("success");
    } catch (error) {
      setMessage(error.code ? getAuthErrorMessage(error.code) : error.message);
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  }

  async function handlePasswordReset() {
    setMessage("");
    setMessageType("");

    if (!email.trim()) {
      setMessage("Enter your email address first, then choose Forgot password.");
      setMessageType("error");
      return;
    }
    
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("If an account exists for that email, a reset link has been sent.");
      setMessageType("success");
    } catch (error) {
      setMessage(getAuthErrorMessage(error.code));
      setMessageType("error");
    }
  }
  if (profile) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="login-page">
      <section className="login-showcase" aria-label="Djm Global Academy">
        <div className="showcase-topline">
          <div className="academy-mark" aria-hidden="true">
            <span>D</span>
            <span className="academy-mark-star">✦</span>
          </div>
          <span className="showcase-wordmark">DJM GLOBAL ACADEMY</span>
        </div>

        <div className="showcase-copy">
          <span className="eyebrow"><span /> LEARN. GROW. LEAD.</span>
          <h1>Every great<br />future starts<br /><em>here.</em></h1>
          <p>A brighter way to learn, teach, and stay connected to everything happening at your school.</p>
        </div>

        <div className="showcase-art" aria-hidden="true">
          <div className="art-sun" />
          <div className="art-book book-back" />
          <div className="art-book book-front">
            <div className="book-page-line" />
            <div className="book-page-line short" />
            <div className="book-page-line" />
          </div>
          <div className="art-spark spark-one">✳</div>
          <div className="art-spark spark-two">✦</div>
          <div className="art-orbit" />
        </div>

        <div className="showcase-footer">
          <span>Curiosity opens doors.</span>
          <span className="footer-dots"><i /><i /><i /></span>
        </div>
      </section>

      <section className="login-panel">
        <div className="mobile-brand">
          <div className="academy-mark" aria-hidden="true"><span>D</span><span className="academy-mark-star">✦</span></div>
          <span>DJM GLOBAL ACADEMY</span>
        </div>

        <div className="login-card">
          <div className="welcome-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3.5 20 7v5.4c0 4.1-2.8 7.3-8 8.8-5.2-1.5-8-4.7-8-8.8V7l8-3.5Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="m8.7 12 2.2 2.2 4.5-4.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="card-kicker">YOUR SCHOOL, ALL IN ONE PLACE</p>
          <h2>Welcome back</h2>
          <p className="card-subtitle">Sign in to continue to your school portal.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
                <path d="m4.5 7 7.5 6 7.5-6" />
              </svg>
              <input
                id="email"
                type="email"
                autoComplete="username"
                placeholder="you@school.edu"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="password-label-row">
              <label htmlFor="password">Password</label>
              <button className="text-button" type="button" onClick={handlePasswordReset}>
                Forgot password?
              </button>
            </div>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4.5" y="10" width="15" height="10" rx="2.2" />
                <path d="M8 10V7.3a4 4 0 0 1 8 0V10M12 14v2.5" />
              </svg>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="password-toggle"
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {message && <p className={`form-message ${messageType}`} role="status">{message}</p>}

            <button className="sign-in-button" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
              {!isLoading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="secure-note">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2.5 16 5v4.1c0 3.1-2.1 5.5-6 6.7-3.9-1.2-6-3.6-6-6.7V5l6-2.5Z" stroke="currentColor" strokeWidth="1.3" />
              <path d="m7.7 9.1 1.5 1.5 3.1-3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Your account is protected with secure sign-in.
          </div>
        </div>

        <footer className="login-footer">
          <span>© {new Date().getFullYear()} DJM Global Academy</span>
          <span>Made for learning <b>✦</b></span>
        </footer>
      </section>
    </main>
  );
}

function getAuthErrorMessage(errorCode) {
  switch (errorCode) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is incorrect. Please try again.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Unable to connect. Check your internet connection and try again.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    default:
      return "We couldn't sign you in. Please try again.";
  }
}

export default Login;
