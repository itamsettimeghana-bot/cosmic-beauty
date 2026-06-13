import products from "../data/products";

function Products() {
  return (
    <section className="products-section">

      <h2>Featured Products</h2>

      <div className="products-grid">

        {products.map((item) => {

          const discountedPrice =
            item.price -
            (item.price * item.discount) / 100;

          return (
            <div className="product-card" key={item.id}>

              <span className="discount-badge">
                {item.discount}% OFF
              </span>

              <img
                src={item.image}
                alt={item.name}
              />

              <h3>{item.name}</h3>

              <p>{item.brand}</p>

              <div className="price-box">

                <span className="old-price">
                  ₹{item.price}
                </span>

                <span className="new-price">
                  ₹{discountedPrice}
                </span>

              </div>

              <button>
                Add To Cart
              </button>

            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Products;