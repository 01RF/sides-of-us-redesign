import { Link } from 'react-router-dom'
import hero from '../assets/hero.png'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Home() {
  return (
    <main>
      <section
        className="text-light text-center d-flex align-items-center"
        style={{
          backgroundImage: `linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.55)
          ), url(${hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '550px'
        }}
      >
        <div className="container py-5">
          <h1 className="display-2 fw-bold">
            SIDES OF US
          </h1>

          <p className="lead mb-4">
            Different styles. Different sides. One identity.
          </p>

          <Link
            to="/products"
            className="btn btn-light btn-lg px-5"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="display-5 fw-bold mb-4">
          DISCOVER YOUR STYLE
        </h2>

        <p className="lead mx-auto"
          style={{ maxWidth: '750px' }}
        >
          Express your individuality through everyday
          streetwear. Discover minimalist clothing
          designed around comfort, simplicity, and
          personal style.
        </p>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">
            FEATURED COLLECTION
          </h2>

          <p className="lead">
            Find a style for every side of you.
          </p>
        </div>

        <div className="row g-4">
          {products.slice(0, 3).map((product) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={product.id}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link
            to="/products"
            className="btn btn-outline-light px-5 py-3"
          >
            View All Products
          </Link>
        </div>
      </section>

      <section
        className="text-center text-light py-5"
        style={{ backgroundColor: '#191919' }}
      >
        <div className="container py-4">
          <h2 className="display-5 fw-bold">
            WEAR YOUR IDENTITY
          </h2>

          <p className="lead mb-4">
            Your style. Your personality. Your side.
          </p>

          <Link
            to="/about"
            className="btn btn-light px-5 py-3"
          >
            Discover Our Story
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home