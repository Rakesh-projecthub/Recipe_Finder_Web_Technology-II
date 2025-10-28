function RegisterModal() {
  // State for form fields and error
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  // Handle register
  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) {
      setError("Email already registered.");
      return;
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    setSuccess("Registration successful! You can now login.");
    setEmail(""); setPassword(""); setConfirm("");
    setTimeout(() => {
      setSuccess("");
      document.getElementById('registerModalClose').click();
    }, 1200);
  };

  return (
    <div className="modal fade" id="registerModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content rounded-4">
          <div className="modal-header border-0">
            <h5 className="modal-title">Register</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" id="registerModalClose"></button>
          </div>
          <form onSubmit={handleRegister} className="p-3">
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control input-visible rounded-pill" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control input-visible rounded-pill" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control input-visible rounded-pill" value={confirm} onChange={e => setConfirm(e.target.value)} required />
            </div>
            {error && <div className="alert alert-danger py-1">{error}</div>}
            {success && <div className="alert alert-success py-1">{success}</div>}
            <button type="submit" className="btn btn-primary btn-glow rounded-pill w-100">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

window.RegisterModal = RegisterModal;