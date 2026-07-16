import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>🌸 Rosé Ledger</h2>


      <div className="menu">

        <Link to="/">Home</Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/dashboard">
          Expenses
        </Link>

        <Link to="/ai">
          AI Assistant
        </Link>


        <Link to="/login">
          <button>
            Login
          </button>
        </Link>


      </div>

    </nav>
  );
}

export default Navbar;