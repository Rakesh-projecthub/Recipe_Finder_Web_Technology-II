function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm rounded mb-4 px-3">
      <a className="navbar-brand fw-bold fs-3" href="#">Recipe Finder</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Recipes</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Favourites</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Support</a></li>
        </ul>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary btn-glow rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
          <button className="btn btn-primary btn-glow rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#registerModal">Register</button>
        </div>
      </div>
    </nav>
  );
}

window.Navbar = Navbar;