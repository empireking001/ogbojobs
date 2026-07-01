import { useState, useEffect } from 'react'
import { Search, Trash2, RefreshCw, ExternalLink, Filter } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'

function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('np_admin_token')}` }
}

const CATEGORIES = ['All', 'Politics', 'Business', 'Sports', 'Entertainment', 'Technology', 'Health', 'Education', 'General']

export default function AdminNews() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [fetching, setFetching] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const params = { limit: 30, page }
      if (category !== 'All') params.category = category
      if (search) params.q = search
      const res = await axios.get('/api/news', { params, headers: authHeaders() })
      setArticles(res.data.articles || [])
      setTotalPages(res.data.pages || 1)
    } catch {
      toast.error('Failed to load articles')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchArticles() }, [category, page])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    fetchArticles()
  }

  const deleteArticle = async (id) => {
    if (!confirm('Delete this article?')) return
    try {
      await axios.delete(`/api/news/${id}`, { headers: authHeaders() })
      setArticles(articles.filter(a => a._id !== id))
      toast.success('Article deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  const updateCategory = async (id, newCat) => {
    try {
      await axios.patch(`/api/news/${id}`, { category: newCat }, { headers: authHeaders() })
      setArticles(articles.map(a => a._id === id ? { ...a, category: newCat } : a))
      toast.success('Category updated')
    } catch {
      toast.error('Update failed')
    }
  }

  const triggerFetch = async () => {
    setFetching(true)
    try {
      await axios.post('/api/seo/fetch-news', {}, { headers: authHeaders() })
      toast.success('News fetch started! Refresh in 1 minute.')
    } catch {
      toast.error('Fetch failed')
    } finally {
      setFetching(false)
    }
  }

  return (
    <div>
      <div className="admin-page-header">
        <h2>News Articles</h2>
        <button className="btn btn-primary" onClick={triggerFetch} disabled={fetching}>
          <RefreshCw size={14} className={fetching ? 'spin' : ''} />
          {fetching ? 'Fetching...' : 'Fetch Latest News'}
        </button>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <form onSubmit={handleSearch} className="admin-search">
          <Search size={14} />
          <input
            placeholder="Search articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`cat-tab ${category === c ? 'active' : ''}`}
              onClick={() => { setCategory(c); setPage(1) }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>{articles.length} articles shown</h3>
          <span className="badge badge-green">Auto-refreshes every 30 min</span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <div className="spinner" />
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Source</th>
                <th>Category</th>
                <th>Published</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map(a => (
                <tr key={a._id}>
                  <td style={{ maxWidth: 320 }}>
                    <strong style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4 }}>
                      {a.title}
                    </strong>
                  </td>
                  <td>
                    <span className="badge badge-beige">{a.source}</span>
                  </td>
                  <td>
                    <select
                      value={a.category}
                      onChange={e => updateCategory(a._id, e.target.value)}
                      style={{ fontSize: 12, padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--beige-white)', color: 'var(--ink)', cursor: 'pointer' }}
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ whiteSpace: 'nowrap', fontSize: 12, color: 'var(--ink-muted)' }}>
                    {a.publishedAt ? formatDistanceToNow(new Date(a.publishedAt), { addSuffix: true }) : '—'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <a href={a.link} target="_blank" rel="noopener noreferrer"
                        style={{ color: 'var(--green-deep)', padding: 4 }} title="View original">
                        <ExternalLink size={15} />
                      </a>
                      <button onClick={() => deleteArticle(a._id)}
                        style={{ color: '#e53935', padding: 4 }} title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: 20, borderTop: '1px solid var(--border)' }}>
            <button className="btn btn-outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '6px 14px' }}>
              Previous
            </button>
            <span style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: 'var(--ink-muted)' }}>
              Page {page} of {totalPages}
            </span>
            <button className="btn btn-outline" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '6px 14px' }}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
