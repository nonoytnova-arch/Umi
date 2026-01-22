{/*import { useNavigate } from "react-router-dom";

function Account() {
  const navigate = useNavigate();

  return (
    <div className="account-container">
      <div className="account-card">
        <h2 className="account-title">Welcome to Amazon Clone</h2>

        <p className="account-subtext">
          Sign in to access orders, wishlist, and personalized recommendations.
        </p>

        <button className="account-btn" onClick={() => navigate("/signin")}>
          Sign in with Amazon
        </button>

        <p className="account-note">
          New to Amazon Clone? <span className="create-link">Create an account</span>
        </p>
      </div>
    </div>
  );
}

export default Account;*/}





import { useNavigate } from "react-router-dom";

function Account() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h2>Welcome to Amazon Clone</h2>

      <button className="amazon-btn" onClick={() => navigate("/signin")}>
        Sign in with Amazon
      </button>
    </div>
  );
}

export default Account;
