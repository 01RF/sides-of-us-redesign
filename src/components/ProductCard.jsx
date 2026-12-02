function ProductCard({ product }) {
  return (
    <div className="card h-100 bg-dark text-light border-secondary">
      <img
  src={product.image}
  className="card-img-top"
  alt={product.name}
  style={{
    width: '100%',
    height: '350px',
    minHeight: '350px',
    maxHeight: '350px',
    objectFit: 'contain',
    backgroundColor: '#f2f2f2',
    padding: '0px'
  }}
/>

      <div className="card-body">
        <small className="text-secondary">
          {product.category}
        </small>

        <h5 className="card-title mt-2">
          {product.name}
        </h5>

        <p className="card-text">
          {product.description}
        </p>

        <h5 className="fw-bold">
          ₱{product.price.toLocaleString()}
        </h5>
      </div>
    </div>
  )
}

export default ProductCard