import './index.css'
import { useState, useEffect } from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)

  // close sidebar when resizing to desktop
  useEffect(()=>{
    function onResize(){ if(window.innerWidth > 900) setOpen(false) }
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
  },[])

  function handleNavClick(e){
    // support both anchor clicks and keyboard activation
    e.preventDefault()
    const href = e.currentTarget.getAttribute('href')
    const id = href && href.startsWith('#') ? href.slice(1) : null
    if(id){
      const el = document.getElementById(id)
      if(el){
        // account for sticky header height so section is not hidden behind nav
        const header = document.querySelector('.nav-header')
        const headerHeight = header ? header.getBoundingClientRect().height : 0
        const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
        window.scrollTo({ top: y, behavior: 'smooth' })
      } else {
        // fallback to changing hash
        window.location.hash = href
      }
    }
    setOpen(false)
  }

  return (
    <>
      <header className="nav-header">
        <div className="nav-inner">
          <div className="brand">Juane</div>

          <nav className={`nav-links ${open ? 'open' : ''}`} aria-hidden={(!open && typeof window !== 'undefined' && window.innerWidth <= 900) ? 'true' : 'false'}>
            <a href="#home" onClick={handleNavClick}>Home</a>
            <a href="#about" onClick={handleNavClick}>About</a>
            <a href="#education" onClick={handleNavClick}>Education</a>
            <a href="#experience" onClick={handleNavClick}>Experience</a>
            <a href="#skills" onClick={handleNavClick}>Skills</a>
            <a href="#contact" onClick={handleNavClick}>Contact</a>
          </nav>

          <button
            className={`nav-toggle ${open ? 'open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={()=>setOpen(v=>!v)}
          >
            <span className="hamburger" />
          </button>
        </div>
      </header>

      <div className={`nav-overlay ${open ? 'visible' : ''}`} onClick={()=>setOpen(false)} />
    </>
  )
}
