import React from 'react';
import './Login.css';

const Login = () => {
  return (
    <div className="login-wrap">
      <div className="login-card sam-corner-brackets">
        <div className="login-eyebrow">— Welcome back —</div>
        <h2>Sign in</h2>
        <p className="login-sub">Save your favourite flavours and earn scoops on every order.</p>

        <form>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-login">
            Sign in
          </button>
        </form>

        <p className="signup-line">
          New here? <a href="#">Create an account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;