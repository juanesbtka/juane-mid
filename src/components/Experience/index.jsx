import './index.css'

export default function Experience(){
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="card-list">
        <article className="card item">
          <div className="card-left">🏅</div>
          <div className="card-body">
            <h3>Achievements & Competitions</h3>
            <p className="muted">Various · Childhood</p>
            <p>Won several speech competitions during childhood and represented my school in multiple contests, including mathematics competitions. These experiences helped me build confidence, public speaking skills, and a passion for learning and challenge-based activities.</p>
          </div>
        </article>
        <article className="card item">
          <div className="card-left">🤝</div>
          <div className="card-body">
            <h3>Public Relations</h3>
            <p className="muted">BEM Unklab · 2 consecutive semesters</p>
            <p>Served as a Public Relations crew member for two consecutive semesters at BEM Unklab. I was entrusted with PR responsibilities and repeatedly selected as a committee member for events, handling communications, promotions, and coordination with stakeholders.</p>
          </div>
        </article>
      </div>
    </section>
  )
}
