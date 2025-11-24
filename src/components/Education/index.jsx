import './index.css'

export default function Education(){
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <div className="card-list">
        <article className="card item">
          <div className="card-left">🎓</div>
          <div className="card-body">
            <h3>Computer Science Student</h3>
            <p className="muted">Klabat University · 2023 - Present</p>
            <p>Currently pursuing a degree in Computer Science at Klabat University with a focus on UI/UX and design, developing user-centred interfaces and engaging visual experiences.</p>
          </div>
        </article>
        <article className="card item">
          <div className="card-left">🎓</div>
          <div className="card-body">
            <h3>High School</h3>
            <p className="muted">SLA Tompaso · 2022 - 2023</p>
            <p>Attended SMA Klabat from 2020 to 2022 before transferring to SLA Tompaso, where I completed my high school studies in 2023. During this time I developed a strong interest in the arts and creative subjects.</p>
          </div>
        </article>
      </div>
    </section>
  )
}
