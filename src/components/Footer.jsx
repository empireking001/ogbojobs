import { Link } from 'react-router-dom'
import { Newspaper, Landmark, GraduationCap, Twitter, Facebook, Instagram } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>Naija</span><span className="logo-portal">Portal</span>
          </Link>
          <p>Nigeria's hub for news, loan comparisons, and scholarship opportunities. Built for Nigerians, everywhere.</p>
          <div className="footer-social">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4><Newspaper size={14} /> News</h4>
            <ul>
              <li><Link to="/news?cat=politics">Politics</Link></li>
              <li><Link to="/news?cat=business">Business</Link></li>
              <li><Link to="/news?cat=sports">Sports</Link></li>
              <li><Link to="/news?cat=entertainment">Entertainment</Link></li>
              <li><Link to="/news?cat=technology">Technology</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4><Landmark size={14} /> Loans</h4>
            <ul>
              <li><Link to="/loans?type=personal">Personal Loans</Link></li>
              <li><Link to="/loans?type=business">Business Loans</Link></li>
              <li><Link to="/loans?type=student">Student Loans</Link></li>
              <li><Link to="/loans?type=mortgage">Mortgage</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4><GraduationCap size={14} /> Scholarships</h4>
            <ul>
              <li><Link to="/scholarships?level=undergraduate">Undergraduate</Link></li>
              <li><Link to="/scholarships?level=postgraduate">Postgraduate</Link></li>
              <li><Link to="/scholarships?dest=abroad">Study Abroad</Link></li>
              <li><Link to="/scholarships?dest=local">Local</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} NaijaPortal. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/advertise">Advertise</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
