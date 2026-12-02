import { useState } from 'react'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    event.target.reset()
  }

  return (
    <main className="container py-5">
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          CONTACT US
        </h1>
        <p className="lead">
          We'd love to hear from you.
        </p>
      </section>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card bg-dark border-secondary p-4">

            <h2 className="mb-4">Send a Message</h2>

            {submitted && (
              <div className="alert alert-success" role="status">
                Thank you for filling out our contact form!
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="Write your message"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-light w-100"
              >
                Send Message
              </button>
            </form>

          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact