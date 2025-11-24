import './index.css'

export default function Contact(){
  // Update these URLs/numbers if you want different accounts
  const githubUrl = 'https://github.com/juanesbtka'
  const instagramUrl = 'https://instagram.com/juanesbtka_'
  const email = 'juanekaindeh@gmail.com'
  const phoneLocal = '085298638034'
  // WhatsApp requires international format without leading 0; Indonesia country code = 62
  const whatsappNumberIntl = '6285298638034'
  const whatsappLink = `https://wa.me/${whatsappNumberIntl}`

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Get In Touch</h2>
      <p className="lead">I'm always open to discussing new projects, creative ideas, or opportunities.</p>
      <div className="card contact-card">
        <div className="contact-columns">
          <div>
            <h4>Contact Information</h4>
            <p><strong>Email</strong><br/>{email}</p>
            <p><strong>Phone</strong><br/>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">{phoneLocal}</a>
            </p>
            <p><strong>Location</strong><br/>Manado, Indonesia</p>
          </div>
          <div>
            <h4>Follow Me</h4>
            <p className="follow">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
              {' · '}
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
