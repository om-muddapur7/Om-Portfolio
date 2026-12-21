
export default function Footer() {
  return (
<footer className="site-footer">
  <div className="footer-top">
    <div className="footer-brand">
      <a className="footer-logo" href="#top" aria-label="Om Muddapur, back to top">OM<span>.</span></a>
      <p>Full-stack developer building fast, accessible web applications.</p>
      <div className="footer-socials">
        <a href="https://github.com/om-muddapur7" target="_blank" rel="noreferrer" aria-label="GitHub"><svg aria-hidden="true" focusable="false"><use href="#social-github"></use></svg></a>
        <a href="https://www.linkedin.com/in/om-muddapur-aa56a525b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg aria-hidden="true" focusable="false"><use href="#social-linkedin"></use></svg></a>
        <a href="https://x.com/Om7248" target="_blank" rel="noreferrer" aria-label="X"><svg aria-hidden="true" focusable="false"><use href="#social-x"></use></svg></a>
      </div>
    </div>
    <div className="footer-contact">
      <h2>Get in touch</h2>
      <a href="mailto:ommuddapur7@gmail.com">ommuddapur7@gmail.com</a>
      <p>India</p>
    </div>
  </div>
  <div className="footer-bottom">
    <p>© 2026 Om Muddapur</p>
    <span className="footer-status"><span aria-hidden="true"></span>Available for work</span>
  </div>
</footer>
  );
}
