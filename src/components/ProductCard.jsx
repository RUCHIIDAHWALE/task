/* eslint-disable react/prop-types */

function ProductCard({ product }) {
  const { title, price, category, thumbnail, rating, stock } = product;

  return (
    <article className="product-card">
      <div className="image-wrapper">
        <img src={thumbnail} alt={title} loading="lazy" />
      </div>

      <div className="product-content">
        <h3 className="product-title" title={title}>
          {title}
        </h3>

        <p className="product-category">{category}</p>

        <div className="product-meta">
          <span className="price">₹ {price}</span>
          <span className="badge rating">⭐ {rating}</span>
          <span className="badge stock">
            {stock > 0 ? `In stock: ${stock}` : "Out of stock"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
