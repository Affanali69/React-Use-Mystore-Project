function Home() {
    const products = [
      { id: 1, name: "T-Shirt", price: "$20", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQvVlddXpYO-gl7HCIPqBHDyVzb6vD-b_Xlw&s" },
      { id: 2, name: "Gym Shirt", price: "$25", img: "https://down-ph.img.susercontent.com/file/6b7f7e08427460dbbfc7e204e48d4666" },
      { id: 3, name: "Shoes", price: "$40", img: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-dunk-high-by-you-shoes.png" },
      { id: 4, name: "Cap", price: "$10", img: "https://m.media-amazon.com/images/I/51rWV3B8UpL._AC_SL1000_.jpg" },
      { id: 5, name: "Jacket", price: "$50", img: "https://uniworthdress.com/uploads/product/JK2300-1..jpg" },
      { id: 6, name: "Jeans", price: "$30", img: "https://img.drz.lazcdn.com/collect/sg/p/35503c3a6f450b0306b72f05db4796ea.jpg_960x960q80.jpg_.webp" },
    ];
  
    return (
      <div className="container py-5">
        <h1 className="text-center mb-4 fw-bold">Our Store</h1>
        <div className="row">
          {products.map((p) => (
            <div key={p.id} className="col-md-4 mb-4">
              <div className="card shadow-lg border-0 rounded-4 h-100 hover-card d-flex flex-column">
            
                <img 
                  src={p.img} 
                  className="card-img-top rounded-top-4" 
                  alt={p.name} 
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body text-center d-flex flex-column justify-content-between">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text fw-bold">{p.price}</p>
                  <button className="btn btn-dark rounded-pill px-4 mt-auto">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  export default Home;
  