import { useState } from "react";
import {
  Form,
  FormField,
  FormButton,
  FormDivider,
  FormAlert,
} from "./form";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
  .login-root { font-family: 'Inter', sans-serif; background: #e8eaf0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:2rem; }
  .login-card { width:100%; max-width:960px; background:#fff; border-radius:14px; box-shadow:0 12px 40px rgba(0,0,0,0.12); overflow:hidden; display:grid; grid-template-columns: 1fr 1fr; }
  .login-scene { position:relative; background:#111; min-height:420px; overflow:hidden; }
  .login-scene-img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center top; opacity:0.86; }
  .login-scene-overlay { position:absolute; inset:0; background: linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.55) 100%); z-index:1; }
  .login-scene-content { position:relative; z-index:2; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; padding:2.5rem 2rem; text-align:center; color:#fff }
  .login-scene-title { font-size:28px; font-weight:700; margin:0 0 12px; text-shadow:0 2px 8px rgba(0,0,0,0.3); }
  .login-scene-desc { font-size:13px; color:rgba(255,255,255,0.9); margin:0 0 1.25rem; line-height:1.6; font-weight:300; max-width:260px }
  .login-scene-btn { display:inline-flex; align-items:center; padding:10px 28px; border:2px solid rgba(255,255,255,0.9); border-radius:50px; color:#fff; background:transparent; cursor:pointer }

  .login-form-panel { padding:36px; display:flex; flex-direction:column; justify-content:center }
  .login-heading { font-size:28px; font-weight:700; margin:0 0 6px; text-align:center }
  .login-subheading { font-size:13px; color:#666; text-align:center; margin:0 0 18px }
  .login-form-panel .form-field { max-width:100%; }
  .login-form-panel .form-btn.btn-primary { background:linear-gradient(90deg,#534AB7 0%, #D4537E 100%); border-radius:10px; color:#fff; }

  @media (max-width:920px){ .login-card { grid-template-columns: 1fr; } .login-scene { min-height:220px } }
`;

let cssInjected = false;
function injectCss() {
  if (cssInjected || typeof document === "undefined") return;
  const tag = document.createElement("style");
  tag.textContent = css;
  document.head.appendChild(tag);
  cssInjected = true;
}

export default function Signup({ onSignup, onLogin, onGoogleSignup }) {
  injectCss();

  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [error,     setError]     = useState("");
  const [loading,   setLoading]   = useState(false);

  const validate = () => {
    if (!firstName.trim()) return "Please enter your first name.";
    if (!lastName.trim())  return "Please enter your last name.";
    if (!email.trim())     return "Please enter your email.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address.";
    if (!password)         return "Please create a password.";
    if (password.length < 6) return "Password should be at least 6 characters.";
    if (password !== confirm) return "Passwords do not match.";
    return null;
  };

  const handleSignup = async () => {
    setError("");
    const err = validate();
    if (err) return setError(err);
    setLoading(true);
    try {
      await onSignup?.({ firstName, lastName, email, password, confirmPassword: confirm });
    } catch (e) {
      setError(e?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-card">
        <div className="login-scene">
          <img
            className="login-scene-img"
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80"
            alt="Welcome"
          />
          <div className="login-scene-overlay" />
          <div className="login-scene-content">
            <h2 className="login-scene-title">Welcome</h2>
            <p className="login-scene-desc">Join us and explore great features—create your account to get started.</p>
            <button className="login-scene-btn" onClick={onLogin}>Sign in</button>
          </div>
        </div>
        <div className="login-form-panel">
          <h1 className="login-heading">Create an account</h1>
          <p className="login-subheading">Enter your details to get started</p>

          <Form onSubmit={handleSignup}>
            <FormAlert message={error} variant="error" />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <FormField
                id="signup-first"
                label="First name"
                value={firstName}
                onChange={setFirstName}
                placeholder="First name"
                disabled={loading}
              />
              <FormField
                id="signup-last"
                label="Last name"
                value={lastName}
                onChange={setLastName}
                placeholder="Last name"
                disabled={loading}
              />
            </div>

            <FormField
              id="signup-email"
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              autoComplete="email"
              disabled={loading}
            />

            <FormField
              id="signup-password"
              label="Create password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Create a password"
              autoComplete="new-password"
              disabled={loading}
            />

            <FormField
              id="signup-confirm"
              label="Confirm password"
              type="password"
              value={confirm}
              onChange={setConfirm}
              placeholder="Repeat your password"
              autoComplete="new-password"
              disabled={loading}
            />

            <FormButton
              variant="primary"
              onClick={handleSignup}
              loading={loading}
              loadingText="Creating…"
            >
              Create account →
            </FormButton>
          </Form>

          <FormDivider label="OR" />

          <button className="login-google-btn" onClick={onGoogleSignup} style={{ width: '100%', padding: 11, borderRadius: 10, border: '1px solid #e6e6f0', background:'#fff', cursor:'pointer' }}>
            Sign up with Google
          </button>

          <p className="login-signup-text" style={{ textAlign: 'center', marginTop: 14 }}>
            Already have an account?{' '}
            <button onClick={onLogin} style={{ color: '#534AB7', fontWeight:600, background: 'none', border: 'none', cursor: 'pointer' }}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}