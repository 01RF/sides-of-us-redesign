
import { Link } from 'react-router-dom'

const team = [
  {
    id: 1,
    name: 'Zynon Frio Garcia',
    role: 'Founder'
  },
  {
    id: 2,
    name: 'Kyle Andrei S. Amador',
    role: 'Creative Director'
  },
  {
    id: 3,
    name: 'Pranzen Manuntag',
    role: 'Marketing Manager'
  }
]

function About() {
  return (
    <div className="container py-5">

      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          ABOUT SIDES OF US
        </h1>
        <p className="lead text-secondary">
          Different styles. One identity.
        </p>
      </section>

      <section className="text-center mb-5">
        <h2 className="fw-bold mb-4">OUR STORY</h2>
        <p className="lead">
          Sides of Us is a clothing brand focused on
          modern streetwear and everyday essentials.
          Our collection embraces individuality,
          simplicity, and personal expression through
          comfortable and versatile clothing.
        </p>
      </section>

      <section className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="bg-dark border rounded p-4 h-100">
            <h3 className="fw-bold">OUR MISSION</h3>
            <p className="mb-0">
              To provide comfortable and stylish clothing
              that encourages people to express their
              individuality with confidence.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="bg-dark border rounded p-4 h-100">
            <h3 className="fw-bold">OUR VISION</h3>
            <p className="mb-0">
              To become a recognized streetwear brand
              that promotes creativity, authenticity,
              and personal expression.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center mb-5">
        <h2 className="fw-bold mb-4">OUR VALUES</h2>

        <div className="row g-4">
          {['Individuality', 'Simplicity', 'Comfort'].map(
            (value) => (
              <div className="col-md-4" key={value}>
                <div className="bg-dark border rounded p-4 h-100">
                  <h4 className="fw-bold mb-0">
                    {value}
                  </h4>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      <section className="text-center mb-5">
        <h2 className="fw-bold mb-3">MEET OUR TEAM</h2>

        <p className="text-secondary mb-4">
          The people behind Sides of Us.
        </p>

        <div className="row g-4">
          {team.map((member) => (
            <div className="col-md-4" key={member.id}>
              <div className="bg-dark border rounded p-4 h-100">
                <h4 className="fw-bold mb-2">
                  {member.name}
                </h4>

                <p className="text-secondary mb-0">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center py-4">
        <h2 className="fw-bold mb-3">
          FIND YOUR STYLE
        </h2>

        <p className="mb-4">
          Discover our collection of everyday streetwear.
        </p>

        <Link to="/products" className="btn btn-light px-4 py-2">
          Explore Collection
        </Link>
      </section>

    </div>
  )
}

export default About
