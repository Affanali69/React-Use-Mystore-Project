function Service() {
    const services = [
      { 
        title: "Fast Delivery", 
        desc: "Get your products in just 24 hours at your doorstep.", 
        img: "https://www.shutterstock.com/image-vector/fast-delivery-service-concept-courier-260nw-2529822853.jpg"  
      },
      { 
        title: "Premium Quality", 
        desc: "We deliver only the best, top-notch quality products.", 
        img: "https://img.freepik.com/free-vector/premium-certified-quality-stamp_78370-1800.jpg" 
      },
      { 
        title: "24/7 Support", 
        desc: "Our team is always available to help you, anytime.", 
        img: "https://img.freepik.com/free-vector/24-hour-service-3d-text-background_1017-38077.jpg?semt=ais_hybrid&w=740&q=80" 
      },
    ];
  
    return (
      <div className="container py-5">
        <h1 className="text-center mb-4 fw-bold">Our Services</h1>
        <div className="row">
          {services.map((s, i) => (
            <div key={i} className="col-md-4 mb-4">
              <div className="card shadow-lg border-0 rounded-4 text-center p-4 hover-card h-100">
                <img 
                  src={s.img} 
                  alt={s.title} 
                  className="img-fluid rounded-4 mb-3"
                  style={{height:"200px", objectFit:"cover"}}
                />
                <h3 className="fw-bold">{s.title}</h3>
                <p className="text-muted">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  export default Service;
  