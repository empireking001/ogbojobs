import { useState, useEffect } from 'react'
import { Newspaper, Landmark, GraduationCap, RefreshCw, TrendingUp, Clock } from 'lucide-react'
import api from "../utils/api";
import toast from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'
import './Admin.css'

function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('np_admin_token')}` }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [fetching, setFetching] = useState(false)

  useEffect(() => {
    api.get('/api/admin/stats', { headers: authHeaders() })
      .then(r => setStats(r.data))
      .catch(() => toast.error('Failed to load stats'))
      .finally(() => setLoading(false))
  }, [])

  const triggerFetch = async () => {
    setFetching(true)
    try {
      await api.post('/api/seo/fetch-news', {}, { headers: authHeaders() })
      toast.success('News fetch triggered! Check back in a minute.')
    } catch {
      toast.error('Failed to trigger fetch')
    } finally {
      setFetching(false)
    }
  }

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><div className="spinner" /></div>

  const statCards = [
    { label: 'Total Articles', value: stats?.totalArticles || 0, icon: <Newspaper size={20} />, color: '#1a6b3a' },
    { label: 'Active Loans', value: stats?.totalLoans || 0, icon: <Landmark size={20} />, color: '#2d8a52' },
    { label: 'Scholarships', value: stats?.totalScholarships || 0, icon: <GraduationCap size={20} />, color: '#4aab6d' },
    { label: 'News Sources', value: 8, icon: <TrendingUp size={20} />, color: '#c8b89a' },
  ]

  return (
    <div>
      <div className="admin-page-header">
        <h2>Dashboard</h2>
        <button className="btn btn-primary" onClick={triggerFetch} disabled={fetching}>
          <RefreshCw size={15} className={fetching ? 'spin' : ''} />
          {fetching ? 'Fetching...' : 'Fetch News Now'}
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {statCards.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-icon" style={{ background: s.color + '18', color: s.color }}>
              {s.icon}
            </div>
            <div className="stat-card-value">{s.value.toLocaleString()}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent Articles */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Recent Articles</h3>
            <span className="badge badge-green">Live</span>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Source</th>
                <th>Category</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentArticles?.map(a => (
                <tr key={a._id}>
                  <td><strong style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.title}</strong></td>
                  <td>{a.source}</td>
                  <td><span className="badge badge-green">{a.category}</span></td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
                      <Clock size={11} />
                      {formatDistanceToNow(new Date(a.publishedAt), { addSuffix: true })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Category Breakdown */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Articles by Category</h3>
          </div>
          <div style={{ padding: '8px 0' }}>
            {stats?.categoryBreakdown?.map(c => (
              <div key={c._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px', borderBottom: '1px solid var(--beige-light)' }}>
                <span style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{c._id}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 80, height: 6, background: 'var(--beige-light)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min((c.count / (stats?.totalArticles || 1)) * 100, 100)}%`, height: '100%', background: 'var(--green-deep)', borderRadius: 3 }} />
                  </div>
                  <span className="badge badge-beige">{c.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Source Breakdown */}
      <div className="admin-card" style={{ marginTop: 20 }}>
        <div className="admin-card-header">
          <h3>Articles by Source</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {stats?.sourceBreakdown?.map(s => (
            <div key={s._id} style={{ padding: '16px 20px', borderRight: '1px solid var(--beige-light)', borderBottom: '1px solid var(--beige-light)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--green-deep)' }}>{s.count}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>{s._id}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
