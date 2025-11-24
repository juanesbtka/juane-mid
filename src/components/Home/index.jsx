import './index.css'

export default function Home(){
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="avatar-wrap">
          <img src="/src/assets/profile.jpg" alt="profile" className="avatar" />
        </div>
        <p className="greeting">Hello, I'm</p>
        <h1 className="name">Juane</h1>
        <p className="tagline">Developer | Creative Thinker | Designer</p>
        <button className="cta">Get In Touch</button>
        <div className="scroll-down">↓</div>
      </div>
    </section>
  )
}
