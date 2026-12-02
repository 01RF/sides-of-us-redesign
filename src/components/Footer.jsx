function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container text-center">

        <h4 className="fw-bold mb-3">
          SIDES OF US
        </h4>

        <p className="mb-3">
          Express your individuality through modern
          streetwear and everyday essentials.
        </p>

        <hr />

        <p className="small mb-0">
          © {new Date().getFullYear()} SIDES OF US.
          All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer