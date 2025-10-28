function LoginModal() {
  // State for form fields and error
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setError("");
      // You can set login state here
      alert("Login successful!");
      document.getElementById('loginModalClose').click();
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="modal fade" id="loginModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content rounded-4">
          <div className="modal-header border-0">
            <h5 className="modal-title">Login</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" id="loginModalClose"></button>
          </div>
          <form onSubmit={handleLogin} className="p-3">
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control input-visible rounded-pill" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control input-visible rounded-pill" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && <div className="alert alert-danger py-1">{error}</div>}
            <button type="submit" className="btn btn-primary btn-glow rounded-pill w-100">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

window.LoginModal = LoginModal;