function Support() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState("");
  
  React.useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .support-container {
        min-height: calc(100vh - 100px);
        background: linear-gradient(135deg, #f6f9fc 0%, #e9ecef 100%);
        padding: 3rem 0;
        position: relative;
        overflow: hidden;
      }
      .support-container::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 50%);
        animation: rotate 30s linear infinite;
        pointer-events: none;
      }
      .support-form {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 2rem;
        padding: 2.5rem;
        box-shadow: 0 20px 40px rgba(50,50,93,.15), 0 10px 20px rgba(0,0,0,.1);
        transition: all 0.4s cubic-bezier(.25,.8,.25,1);
        border: 1px solid rgba(255,255,255,0.8);
        position: relative;
        z-index: 1;
      }
      .support-form:hover {
        transform: translateY(-5px);
        box-shadow: 0 30px 60px rgba(50,50,93,.15), 0 15px 35px rgba(0,0,0,.1);
      }
      .form-label {
        font-weight: 600;
        color: #2d3748;
        margin-bottom: 0.5rem;
        font-size: 0.95rem;
      }
      .form-control {
        border: 2px solid #e2e8f0;
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
        transition: all 0.3s ease;
        background: rgba(255, 255, 255, 0.9);
      }
      .form-control:focus {
        border-color: #4299e1;
        box-shadow: 0 0 0 3px rgba(66,153,225,0.2);
        background: white;
      }
      .submit-button {
        background: linear-gradient(45deg, #4299e1, #667eea);
        border: none;
        padding: 1rem 2rem;
        font-weight: 600;
        letter-spacing: 0.5px;
        transition: all 0.3s ease;
      }
      .submit-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 7px 14px rgba(50,50,93,.1), 0 3px 6px rgba(0,0,0,.08);
      }
      .submit-button:active {
        transform: translateY(1px);
      }
      .success-alert {
        background: linear-gradient(45deg, #48bb78, #38a169);
        color: white;
        border: none;
        border-radius: 1rem;
        padding: 1rem;
        animation: slideIn 0.3s ease forwards;
      }
      @keyframes slideIn {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    await new Promise(res => setTimeout(res, 1000)); // Mock async
    setStatus("Message sent! We'll get back to you soon.");
    setName(""); setEmail(""); setMessage("");
    setTimeout(() => setStatus(""), 2000);
  };

  return (
    <div className="support-container">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">How Can We Help?</h2>
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <form className="support-form" onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label">
                  <i className="fas fa-user me-2"></i>Name
                </label>
                <input 
                  className="form-control" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  placeholder="Enter your name"
                  required 
                />
              </div>
              <div className="mb-4">
                <label className="form-label">
                  <i className="fas fa-envelope me-2"></i>Email
                </label>
                <input 
                  type="email" 
                  className="form-control" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="Enter your email"
                  required 
                />
              </div>
              <div className="mb-4">
                <label className="form-label">
                  <i className="fas fa-comment me-2"></i>Message
                </label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  value={message} 
                  onChange={e => setMessage(e.target.value)} 
                  placeholder="How can we assist you?"
                  required
                ></textarea>
              </div>
              <button className="btn submit-button w-100" type="submit">
                <i className="fas fa-paper-plane me-2"></i>Send Message
              </button>
              {status && (
                <div className="success-alert mt-4">
                  <i className="fas fa-check-circle me-2"></i>{status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Support = Support;