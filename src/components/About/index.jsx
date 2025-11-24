import './index.css'

export default function About(){
  return (
    <section id="about" className="section about-section">
      <h2 className="section-title">About Me</h2>
      <div className="card">
        <div className="about-row">
          <div className="about-item">
            <div className="icon">👤</div>
            <h3>Who I Am</h3>
            <p>I'm Juane, a passionate professional dedicated to creating meaningful work and making a positive impact.</p>
          </div>
          <div className="about-item">
            <div className="icon">❤️</div>
            <h3>What I Love</h3>
            <p>Learning new technologies, solving complex problems, and collaborating with talented individuals.</p>
          </div>
          <div className="about-item">
            <div className="icon">🎯</div>
            <h3>My Goals</h3>
            <p>To contribute to projects that make a difference while continuously expanding my skills.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
