import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, RefreshCw } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import AdSlot from '../components/AdSlot'
import NewsCard from '../components/NewsCard'
import api from "../utils/api";
import './NewsPage.css'

const CATEGORIES = ['All', 'Politics', 'Business', 'Sports', 'Entertainment', 'Technology', 'Health', 'Education']

export default function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const activeCategory = searchParams.get('cat') || 'All'

  const fetchNews = async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true)
    else setLoading(true)
    try {
      const params = {}
      if (activeCategory !== 'All') params.category = activeCategory
      if (search) params.q = search
      const res = await api.get('/api/news', { params })
      setArticles(res.data.articles || [])
    } catch {
      setArticles([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { fetchNews() }, [activeCategory])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = {}
    if (activeCategory !== 'All') params.cat = activeCategory
    if (search) params.q = search
    setSearchParams(params)
    fetchNews()
  }

  const setCategory = (cat) => {
    const params = {}
    if (cat !== 'All') params.cat = cat
    if (search) params.q = search
    setSearchParams(params)
  }

  return (
    <>
      <SEOHead
        title="Nigerian News — Latest Headlines"
        description="Get the latest Nigerian news from Punch, Vanguard, Channels, Guardian and more — all in one place on NaijaPortal."
        keywords="Nigeria news today, Nigerian headlines, Punch newspaper, Vanguard news, Channels TV"
        canonical="https://naijaPortal.com/news"
      />

      <div className="news-page">
        {/* Page Header */}
        <div className="news-header">
          <div className="container news-header-inner">
            <div>
              <span className="section-label">Live Feed</span>
              <h1 className="section-title">Nigerian News</h1>
              <div className="divider" />
              <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>
                Aggregated from Punch, Vanguard, Channels, Guardian, Thisday & more
              </p>
            </div>
            <button
              className="btn btn-outline refresh-btn"
              onClick={() => fetchNews(true)}
              disabled={refreshing}
            >
              <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Ad - leaderboard */}
        <div className="container" style={{ marginBottom: 8 }}>
          <AdSlot type="leaderboard" />
        </div>

        {/* Search + Filter Bar */}
        <div className="news-toolbar">
          <div className="container news-toolbar-inner">
            <form onSubmit={handleSearch} className="news-search">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search Nigerian news..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px' }}>Search</button>
            </form>

            <div className="cat-tabs">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div className="container news-body">
          <div className="news-main">
            {loading ? (
              <div className="loading-center"><div className="spinner" /></div>
            ) : articles.length === 0 ? (
              <div className="empty-state">
                <Search size={40} />
                <p>No articles found. Try a different search or category.</p>
              </div>
            ) : (
              <div className="news-list">
                {articles.map((article, i) => (
                  <>
                    <NewsCard key={article._id || i} article={article} featured={i === 0} />
                    {/* Ad every 6 articles */}
                    {(i + 1) % 6 === 0 && (
                      <div key={`ad-${i}`} style={{ gridColumn: '1 / -1' }}>
                        <AdSlot type="wide" />
                      </div>
                    )}
                  </>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="news-sidebar">
            <AdSlot type="rectangle" />
            <div className="sidebar-widget">
              <h4 className="widget-title">Top Sources</h4>
              {['Punch', 'Vanguard', 'Channels TV', 'Guardian', 'Thisday', 'Premium Times', 'Daily Trust', 'BusinessDay'].map(s => (
                <div key={s} className="source-item">{s}</div>
              ))}
            </div>
            <AdSlot type="rectangle" />
          </aside>
        </div>
      </div>
    </>
  )
}
