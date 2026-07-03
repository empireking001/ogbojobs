import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Newspaper, Landmark, GraduationCap, ArrowRight, TrendingUp } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import AdSlot from '../components/AdSlot'
import NewsCard from '../components/NewsCard'
import api from "../utils/api";
import './HomePage.css'

export default function HomePage() {
  const [latestNews, setLatestNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/news?limit=6')
      .then(r => setLatestNews(r.data.articles || []))
      .catch(() => setLatestNews([]))
      .finally(() => setLoading(false))
  }, [])

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "NaijaPortal",
    "url": "https://naijaPortal.com",
    "description": "Nigeria's #1 hub for news, loan comparisons, and scholarship opportunities",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://naijaPortal.com/news?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  }

  return (
    <>
      <SEOHead schema={schema} />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="section-label">Welcome to NaijaPortal</span>
            <h1 className="hero-title">
              Everything a Nigerian needs.<br />
              <span className="hero-accent">One portal.</span>
            </h1>
            <p className="hero-sub">
              Latest news from trusted sources, loan comparisons across top fintechs,
              and scholarships updated daily — all free, all Nigerian.
            </p>
            <div className="hero-cta">
              <Link to="/news" className="btn btn-primary">Read Today's News <ArrowRight size={16} /></Link>
              <Link to="/scholarships" className="btn btn-outline">Find Scholarships</Link>
            </div>
          </div>
          <div className="hero-stats">
            {[
              { label: 'News Sources', value: '10+' },
              { label: 'Loan Products', value: '30+' },
              { label: 'Scholarships', value: '200+' },
            ].map(s => (
              <div key={s.label} className="hero-stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad slot - leaderboard */}
      <div className="container" style={{ marginTop: 24 }}>
        <AdSlot type="leaderboard" />
      </div>

      {/* Three sections */}
      <section className="sections-grid">
        <div className="container sections-inner">
          {[
            {
              icon: <Newspaper size={28} />,
              title: 'Nigerian News',
              desc: 'Headlines from Punch, Vanguard, Channels, Guardian, Thisday — refreshed every 30 minutes.',
              link: '/news',
              color: 'green'
            },
            {
              icon: <Landmark size={28} />,
              title: 'Loan Comparator',
              desc: 'Compare interest rates, tenures and eligibility across Carbon, FairMoney, PalmCredit and more.',
              link: '/loans',
              color: 'beige'
            },
            {
              icon: <GraduationCap size={28} />,
              title: 'Scholarship Finder',
              desc: 'Local and international scholarships for Nigerian students. Updated daily. Never miss a deadline.',
              link: '/scholarships',
              color: 'green'
            }
          ].map(s => (
            <Link to={s.link} key={s.title} className={`section-card section-card--${s.color}`}>
              <div className="section-card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="section-card-cta">Explore <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section className="latest-news">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label"><TrendingUp size={12} /> Trending Now</span>
              <h2 className="section-title">Latest Headlines</h2>
              <div className="divider" />
            </div>
            <Link to="/news" className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>
              All News <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
              <div className="spinner" />
            </div>
          ) : latestNews.length > 0 ? (
            <div className="news-grid">
              {latestNews.map((article, i) => (
                <NewsCard key={article._id || i} article={article} featured={i === 0} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Newspaper size={40} />
              <p>News loading soon. Check back shortly.</p>
            </div>
          )}
        </div>
      </section>

      {/* Mid-page ad */}
      <div className="container">
        <AdSlot type="rectangle" />
      </div>
    </>
  )
}
