import { Link } from 'react-router-dom'
import { Home, Newspaper, Landmark, GraduationCap } from 'lucide-react'
import SEOHead from '../components/SEOHead'

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found — NaijaPortal" />
      <div style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(80px, 15vw, 140px)',
            fontWeight: 800,
            color: 'var(--green-pale)',
            lineHeight: 1,
            marginBottom: 16
          }}>404</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 12 }}>
            Page Not Found
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: 15, maxWidth: 380, margin: '0 auto 32px' }}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary"><Home size={15} /> Go Home</Link>
            <Link to="/news" className="btn btn-outline"><Newspaper size={15} /> News</Link>
            <Link to="/loans" className="btn btn-outline"><Landmark size={15} /> Loans</Link>
            <Link to="/scholarships" className="btn btn-outline"><GraduationCap size={15} /> Scholarships</Link>
          </div>
        </div>
      </div>
    </>
  )
}
