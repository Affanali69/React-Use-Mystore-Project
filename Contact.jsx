function Contact() {
    return (
      <div className="container py-5">
        <h2 className="fw-bold text-center mb-4">Get in Touch</h2>
        <div className="row g-4">
          
      
          <div className="col-md-5">
            <div className="card shadow-lg border-0 rounded-4 p-4 h-100 hover-card">
              <h4 className="fw-bold mb-3">Contact Information</h4>
              <p className="mb-2"><i className="bi bi-geo-alt-fill text-danger"></i>KEPZ LANDHI-34</p>
              <p className="mb-2"><i className="bi bi-telephone-fill text-primary"></i> +92 3130275424</p>
              <p className="mb-2"><i className="bi bi-envelope-fill text-success"></i> affannawab087@gmail.com</p>
              <hr />
              <p className="text-muted">
                Our support team is available <span className="fw-bold">24/7</span>.  
                Feel free to reach out anytime.
              </p>
            </div>
          </div>
  
          
          <div className="col-md-7">
            <div className="card shadow-lg border-0 rounded-4 p-4 hover-card">
              <h4 className="fw-bold text-center mb-3">Send Us a Message</h4>
              <form>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input type="text" className="form-control rounded-3" placeholder="Your Name" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input type="email" className="form-control rounded-3" placeholder="Your Email" />
                  </div>
                </div>
                <input type="text" className="form-control rounded-3 mb-3" placeholder="Subject" />
                <textarea className="form-control rounded-3 mb-3" rows="4" placeholder="Your Message"></textarea>
                <button className="btn btn-dark w-100 rounded-pill">Send Message</button>
              </form>
            </div>
          </div>
  
        </div>
      </div>
    );
  }
  
  export default Contact;
  