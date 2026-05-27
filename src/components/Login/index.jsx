import { useState } from "react";
import {
  Form,
  FormField,
  FormButton,
  FormDivider,
  FormCheckbox,
  FormAlert,
} from "./form";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap');

  .login-root {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f7;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }
  .login-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
    max-width: 820px;
    min-height: 520px;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 12px 48px rgba(0,0,0,0.13);
    background: #fff;
  }
  .login-left {
    padding: 3rem 2.75rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: #fff;
  }
  .login-brand {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 2.25rem;
  }
  .login-brand-dot {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: linear-gradient(135deg, #534AB7, #D4537E);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
  }
  .login-brand-name {
    font-size: 14px;
    font-weight: 500;
    color: #1a1a2e;
  }
  .login-title {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0 0 6px;
  }
  .login-subtitle {
    font-size: 13px;
    color: #888;
    font-weight: 300;
    margin: 0 0 2rem;
  }
  .login-row-opts {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.4rem;
  }
  .login-forgot {
    font-size: 12.5px;
    color: #534AB7;
    font-weight: 500;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    font-family: 'DM Sans', sans-serif;
  }
  .login-forgot:hover { text-decoration: underline; }
  .login-google-btn {
    width: 100%;
    padding: 11px;
    border: 1px solid #e0e0e8;
    border-radius: 10px;
    background: #fff;
    font-size: 13.5px;
    font-weight: 400;
    font-family: 'DM Sans', sans-serif;
    color: #333;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    transition: background .15s, border-color .15s;
    margin-bottom: 1.5rem;
  }
  .login-google-btn:hover { background: #f7f7fc; border-color: #c8c8d8; }
  .login-signup-text {
    font-size: 12.5px;
    color: #888;
    text-align: center;
    font-family: 'DM Sans', sans-serif;
  }
  .login-signup-text button {
    color: #534AB7;
    font-weight: 500;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 12.5px;
    font-family: 'DM Sans', sans-serif;
    padding: 0;
  }
  .login-signup-text button:hover { text-decoration: underline; }
  .login-right {
    position: relative;
    overflow: hidden;
    background: #0a1628;
  }
  .login-scene-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(160deg, rgba(15,20,40,0.25) 0%, rgba(10,15,30,0.65) 100%);
    z-index: 1;
  }
  .login-scene-content {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 2.5rem;
  }
  .login-scene-title {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 600;
    color: #fff;
    margin: 0 0 10px;
    line-height: 1.25;
  }
  .login-scene-desc {
    font-size: 13px;
    color: rgba(255,255,255,0.76);
    margin: 0 0 1.75rem;
    line-height: 1.65;
    font-weight: 300;
  }
  .login-scene-btn {
    display: inline-flex;
    align-items: center;
    padding: 11px 26px;
    border: 1.5px solid rgba(255,255,255,0.85);
    border-radius: 50px;
    color: #fff;
    font-size: 13.5px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    background: transparent;
    cursor: pointer;
    transition: background .15s;
    align-self: flex-start;
  }
  .login-scene-btn:hover { background: rgba(255,255,255,0.12); }

  @media (max-width: 620px) {
    .login-card { grid-template-columns: 1fr; }
    .login-right { min-height: 220px; }
    .login-scene-content { justify-content: center; }
  }
`;

let loginCssInjected = false;
function injectCss() {
  if (loginCssInjected || typeof document === "undefined") return;
  const tag = document.createElement("style");
  tag.textContent = css;
  document.head.appendChild(tag);
  loginCssInjected = true;
}

const GoogleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

/**
 * Login page
 *
 * Props:
 *   onLogin({ email, password, remember })  — async, throws to display error
 *   onSignUp()          — navigate to sign-up page
 *   onForgotPassword()  — navigate to forgot-password page
 *   onGoogleLogin()     — trigger Google OAuth flow
 */
export default function Login({ onLogin, onSignUp, onForgotPassword, onGoogleLogin }) {
  injectCss();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const validate = () => {
    if (!email.trim())               return "Please enter your email.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address.";
    if (!password)                   return "Please enter your password.";
    return null;
  };

  const handleSignIn = async () => {
    setError("");
    const err = validate();
    if (err) return setError(err);
    setLoading(true);
    try {
      await onLogin?.({ email, password, remember });
    } catch (e) {
      setError(e?.message || "Sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-card">

        {/* ── Left: form ── */}
        <div className="login-left">
          <div className="login-brand">
            <div className="login-brand-dot">A</div>
            <span className="login-brand-name">AppName</span>
          </div>

          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Please enter your details to sign in</p>

          <Form onSubmit={handleSignIn}>
            <FormAlert message={error} variant="error" />

            <FormField
              id="login-email"
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              autoComplete="email"
              disabled={loading}
            />

            <FormField
              id="login-password"
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={loading}
            />

            <div className="login-row-opts">
              <FormCheckbox
                id="login-remember"
                label="Remember me"
                checked={remember}
                onChange={setRemember}
              />
              <button className="login-forgot" type="button" onClick={onForgotPassword}>
                Forgot password?
              </button>
            </div>

            <FormButton
              variant="primary"
              onClick={handleSignIn}
              loading={loading}
              loadingText="Signing in…"
            >
              Sign in →
            </FormButton>
          </Form>

          <FormDivider label="OR" />

          <button className="login-google-btn" onClick={onGoogleLogin}>
            <GoogleIcon />
            Sign in with Google
          </button>

          <p className="login-signup-text">
            Don't have an account?{" "}
            <button onClick={onSignUp}>Sign up</button>
          </p>
        </div>

        {/* ── Right: scenic panel ── */}
        <div className="login-right">
          <div style={{
            position: "absolute", inset: 0, opacity: 0.72,
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80')",
            backgroundSize: "cover", backgroundPosition: "center",
          }} />
          <div className="login-scene-overlay" />
          <div className="login-scene-content">
            <h2 className="login-scene-title">Welcome back!</h2>
            <p className="login-scene-desc">
              Log in to access your account and continue<br />your journey with us.
            </p>
            <button className="login-scene-btn" onClick={onSignUp}>Sign up</button>
          </div>
        </div>

      </div>
    </div>
  );
}