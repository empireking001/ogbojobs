import { useState, useEffect } from 'react'
import { GraduationCap, ExternalLink, Calendar, CheckCircle, Search, MapPin } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import AdSlot from '../components/AdSlot'
import api from "../utils/api";
import { format, isPast } from 'date-fns'
import './ScholarshipsPage.css'

const LEVELS = ['All', 'undergraduate', 'postgraduate', 'phd', 'secondary', 'vocational']
const DESTINATIONS = ['All', 'local', 'abroad', 'both']
const CATEGORIES = ['All', 'government', 'private', 'university', 'ngo', 'international']

export default function ScholarshipsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [level, setLevel] = useState('All')
  const [destination, setDestination] = useState('All')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    setLoading(true)
    const params = { page, limit: 15 }
    if (level !== 'All') params.level = level
    if (destination !== 'All') params.destination = destination
    if (category !== 'All') params.category = category
    if (search) params.q = search

    api.get('/api/scholarships', { params })
      .then(r => {
        setItems(r.data.scholarships || [])
        setTotalPages(r.data.pages || 1)
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [level, destination, category, page])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    const params = { page: 1, limit: 15 }
    if (level !== 'All') params.level = level
    if (search) params.q = search
    api.get('/api/scholarships', { params })
      .then(r => setItems(r.data.scholarships || []))
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Nigerian Scholarship Finder",
    "description": "Find local and international scholarships for Nigerian students",
    "url": "https://naijaPortal.com/scholarships"
  }

  const daysLeft = (deadline) => {
    if (!deadline) return null
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24))
    return diff
  }

  return (
    <>
      <SEOHead
        title="Nigerian Scholarship Finder — Local & International Scholarships 2026"
        description="Find verified scholarships for Nigerian students. Undergraduate, postgraduate, and PhD scholarships — local and abroad. Updated daily on NaijaPortal."
        keywords="Nigerian scholarships 2026, scholarships for Nigerians, study abroad Nigeria, international scholarships Nigeria"
        canonical="https://naijaPortal.com/scholarships"
        schema={schema}
      />

      <div className="scholarships-page">
        {/* Header */}
        <div className="scholarships-header">
          <div className="container scholarships-header-inner">
            <div>
              <span className="section-label">Scholarship Finder</span>
              <h1 className="section-title">Scholarships for Nigerian Students</h1>
              <div className="divider" />
              <p>Verified local and international scholarships. Updated daily. Never miss a deadline.</p>
            </div>
            <div className="scholarships-header-badges">
              <div className="sch-badge"><GraduationCap size={20} /><span>All Levels</span></div>
              <div className="sch-badge"><MapPin size={20} /><span>Local & Abroad</span></div>
              <div className="sch-badge"><CheckCircle size={20} /><span>Verified Listings</span></div>
            </div>
          </div>
        </div>

        <div className="container" style={{ marginTop: 16 }}>
          <AdSlot type="leaderboard" />
        </div>

        {/* Search + Filters */}
        <div className="scholarships-toolbar">
          <div className="container">
            <form onSubmit={handleSearch} className="sch-search">
              <Search size={16} />
              <input
                placeholder="Search scholarships..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px' }}>Search</button>
            </form>

            <div className="sch-filters">
              <div className="filter-row">
                <span className="filter-label">Level:</span>
                {LEVELS.map(l => (
                  <button key={l} className={`cat-tab ${level === l ? 'active' : ''}`}
                    onClick={() => { setLevel(l); setPage(1) }}
                    style={{ textTransform: 'capitalize' }}>
                    {l}
                  </button>
                ))}
              </div>
              <div className="filter-row">
                <span className="filter-label">Destination:</span>
                {DESTINATIONS.map(d => (
                  <button key={d} className={`cat-tab ${destination === d ? 'active' : ''}`}
                    onClick={() => { setDestination(d); setPage(1) }}
                    style={{ textTransform: 'capitalize' }}>
                    {d === 'both' ? 'Local & Abroad' : d}
                  </button>
                ))}
              </div>
              <div className="filter-row">
                <span className="filter-label">Category:</span>
                {CATEGORIES.map(c => (
                  <button key={c} className={`cat-tab ${category === c ? 'active' : ''}`}
                    onClick={() => { setCategory(c); setPage(1) }}
                    style={{ textTransform: 'capitalize' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container scholarships-body">
          <div className="scholarships-main">
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
                <div className="spinner" />
              </div>
            ) : items.length === 0 ? (
              <div className="empty-state">
                <GraduationCap size={40} />
                <p>No scholarships found. Try different filters.</p>
              </div>
            ) : (
              <>
                <div className="sch-grid">
                  {items.map((item, i) => {
                    const days = daysLeft(item.deadline)
                    const urgent = days !== null && days <= 30
                    const expired = days !== null && days < 0

                    return (
                      <div key={item._id}>
                        <div className={`sch-card ${item.isFeatured ? 'sch-card--featured' : ''} ${expired ? 'sch-card--expired' : ''}`}>
                          {item.isFeatured && <div className="sch-featured-tag">⭐ Featured</div>}

                          <div className="sch-card-body">
                            {/* Header */}
                            <div className="sch-card-header">
                              <div className="sch-logo">
                                {item.logo
                                  ? <img src={item.logo} alt={item.provider} />
                                  : <span>{item.provider?.[0]}</span>
                                }
                              </div>
                              <div className="sch-card-meta">
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                                  <span className="badge badge-green" style={{ textTransform: 'capitalize' }}>{item.level}</span>
                                  <span className="badge badge-beige" style={{ textTransform: 'capitalize' }}>{item.destination === 'both' ? '🌍 Local & Abroad' : item.destination}</span>
                                  {item.isVerified && <span className="badge badge-green">✓ Verified</span>}
                                </div>
                                <p style={{ fontSize: 11, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>{item.provider}</p>
                              </div>
                            </div>

                            {/* Title */}
                            <h3 className="sch-title">{item.title}</h3>

                            {/* Amount + Country */}
                            <div className="sch-highlights">
                              {item.amount && (
                                <div className="sch-highlight">
                                  <span>💰</span>
                                  <span>{item.amount}</span>
                                </div>
                              )}
                              {item.country && (
                                <div className="sch-highlight">
                                  <MapPin size={13} />
                                  <span>{item.country}</span>
                                </div>
                              )}
                            </div>

                            {/* Description */}
                            <p className="sch-desc">{item.description}</p>

                            {/* Benefits */}
                            {item.benefits?.length > 0 && (
                              <div className="sch-benefits">
                                {item.benefits.slice(0, 3).map((b, j) => (
                                  <div key={j} className="sch-benefit-item">
                                    <CheckCircle size={12} />
                                    <span>{b}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Footer */}
                            <div className="sch-footer">
                              <div className="sch-deadline">
                                <Calendar size={13} />
                                {item.deadline ? (
                                  <span style={{ color: expired ? '#e53935' : urgent ? '#f57c00' : 'var(--ink-soft)' }}>
                                    {expired
                                      ? 'Deadline passed'
                                      : urgent
                                        ? `⚡ ${days} days left — ${format(new Date(item.deadline), 'dd MMM yyyy')}`
                                        : `Deadline: ${format(new Date(item.deadline), 'dd MMM yyyy')}`
                                    }
                                  </span>
                                ) : (
                                  <span style={{ color: 'var(--green-deep)' }}>Ongoing / Rolling</span>
                                )}
                              </div>
                              {!expired && (
                                <a
                                  href={item.applyLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-primary"
                                  style={{ padding: '8px 18px', fontSize: 13 }}
                                >
                                  Apply Now <ExternalLink size={12} />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Ad every 5 scholarships */}
                        {(i + 1) % 5 === 0 && (
                          <div style={{ margin: '8px 0' }}>
                            <AdSlot type="wide" />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
                    <button className="btn btn-outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '8px 18px' }}>
                      Previous
                    </button>
                    <span style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: 'var(--ink-muted)', padding: '0 12px' }}>
                      {page} / {totalPages}
                    </span>
                    <button className="btn btn-outline" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '8px 18px' }}>
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="scholarships-sidebar">
            <AdSlot type="rectangle" />
            <div className="sidebar-widget">
              <h4 className="widget-title">Scholarship Tips</h4>
              {[
                'Apply before deadlines — most close without warning',
                'Keep your academic transcript always ready',
                'Write your statement of purpose early',
                'Apply to multiple scholarships simultaneously',
                'Check if scholarship is renewable each year',
              ].map((tip, i) => (
                <div key={i} className="source-item">💡 {tip}</div>
              ))}
            </div>
            <AdSlot type="rectangle" />
          </aside>
        </div>
      </div>
    </>
  )
}
