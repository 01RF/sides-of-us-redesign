import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Products() {
  return (
    <main className="container py-5">
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          OUR COLLECTION
        </h1>

        <p className="lead">
          Discover a style for every side of you.
        </p>

        <hr />
      </section>

      <section className="row g-4">
        {products.map((product) => (
          <div
            className="col-12 col-md-6 col-lg-4"
            key={product.id}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </section>
    </main>
  )
}

export default Products