import './index.css'

export default function Skills(){
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        <div className="skill-card card">
          <h3>Programming</h3>
          <div className="tags"><span>JavaScript</span><span>TypeScript</span><span>Python</span><span>Java</span><span>React</span></div>
        </div>
        <div className="skill-card card">
          <h3>Design</h3>
          <div className="tags"><span>UI/UX</span><span>Canva</span></div>
        </div>
        <div className="skill-card card">
          <h3>Database</h3>
          <div className="tags"><span>MySQL</span></div>
        </div>
        <div className="skill-card card">
          <h3>Others</h3>
          <div className="tags"><span>Git</span></div>
        </div>
      </div>
    </section>
  )
}
