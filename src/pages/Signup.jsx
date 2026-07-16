import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="login-page">
      <div className="login-box">

        <h1>🌸 Rosé Ledger</h1>
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email" />

        <input type="password" placeholder="Password" />

        <input type="password" placeholder="Confirm Password" />

        <button>Create Account</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;