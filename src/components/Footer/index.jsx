import './index.css'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="footer-inner">© {new Date().getFullYear()} Juane — All right reserved</div>
    </footer>
  )
}
