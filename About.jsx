function About() {
    return (
      <div className="container py-5 d-flex justify-content-center">
        <div className="card shadow-lg border-0 rounded-4 overflow-hidden" style={{ maxWidth: "1000px" }}>
          <div className="row g-0">
            <div className="col-md-5">
              <img
                src="https://mobisoftinfotech.com/resources/wp-content/uploads/2016/05/E-Commerce-Inhouse-Banner.jpg"
                className="img-fluid h-100 w-100 object-fit-cover"
                alt="about"
              />
            </div>
            <div className="col-md-7 d-flex flex-column justify-content-center p-4">
              <h2 className="fw-bold mb-3">About Us</h2>
              <p className="text-muted">
                Welcome to <span className="fw-bold">MyStore</span> – your trusted online shopping destination.  
                We believe shopping should be easy, enjoyable, and affordable. From trendy fashion apparel 
                to high-quality gym wear and accessories, we bring you products that match your lifestyle.
              </p>
              <p className="text-muted">
                Since our launch, we have been committed to providing exceptional quality products with 
                fast delivery and excellent customer support. Whether you’re looking for the latest 
                fashion trends, premium sportswear, or stylish everyday essentials, we’ve got you covered.
              </p>
              <ul className="list-unstyled">
                <li className="mb-2">✅ Wide variety of products</li>
                <li className="mb-2">✅ Premium quality guaranteed</li>
                <li className="mb-2">✅ Fast & reliable delivery</li>
                <li className="mb-2">✅ 24/7 customer support</li>
              </ul>
              <p className="fw-bold mt-3">
                Our mission is simple: <span className="text-primary">to bring you the best shopping experience at your fingertips.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  export default About;
  