import { useState, useEffect } from 'react'
import { Search, Globe, FileText, Zap, RefreshCw, Save, Code } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('np_admin_token')}` }
}

const PAGES = ['home', 'news', 'loans', 'scholarships']

export default function AdminSEO() {
  const [activePage, setActivePage] = useState('home')
  const [activeTab, setActiveTab] = useState('meta')
  const [seoData, setSeoData] = useState({})
  const [robots, setRobots] = useState('')
  const [indexNowUrls, setIndexNowUrls] = useState('https://naijaPortal.com\nhttps://naijaPortal.com/news\nhttps://naijaPortal.com/loans\nhttps://naijaPortal.com/scholarships')
  const [saving, setSaving] = useState(false)
  const [pinging, setPinging] = useState(false)
  const [fetching, setFetching] = useState(false)

  useEffect(() => {
    // Load SEO for active page
    axios.get(`/api/seo/${activePage}`, { headers: authHeaders() })
      .then(r => setSeoData(r.data || {}))
      .catch(() => setSeoData({}))
  }, [activePage])

  useEffect(() => {
    // Load robots.txt
    fetch('/robots.txt').then(r => r.text()).then(setRobots)
  }, [])

  const saveMeta = async () => {
    setSaving(true)
    try {
      await axios.put(`/api/seo/${activePage}`, seoData, { headers: authHeaders() })
      toast.success(`SEO for "${activePage}" saved!`)
    } catch {
      toast.error('Save failed')
    } finally {
      setSaving(false)
    }
  }

  const saveRobots = async () => {
    setSaving(true)
    try {
      await axios.post('/api/seo/robots', { content: robots }, { headers: authHeaders() })
      toast.success('robots.txt updated!')
    } catch {
      toast.error('Failed to update robots.txt')
    } finally {
      setSaving(false)
    }
  }

  const pingIndexNow = async () => {
    setPinging(true)
    try {
      const urls = indexNowUrls.split('\n').map(u => u.trim()).filter(Boolean)
      await axios.post('/api/seo/indexnow', { urls }, { headers: authHeaders() })
      toast.success(`Pinged IndexNow with ${urls.length} URLs!`)
    } catch {
      toast.error('IndexNow ping failed')
    } finally {
      setPinging(false)
    }
  }

  const triggerNewsFetch = async () => {
    setFetching(true)
    try {
      await axios.post('/api/seo/fetch-news', {}, { headers: authHeaders() })
      toast.success('News fetch triggered in background!')
    } catch {
      toast.error('Failed')
    } finally {
      setFetching(false)
    }
  }

  const tabs = [
    { id: 'meta', label: 'Meta & OG Tags', icon: <Search size={14} /> },
    { id: 'schema', label: 'JSON-LD Schema', icon: <Code size={14} /> },
    { id: 'robots', label: 'robots.txt', icon: <FileText size={14} /> },
    { id: 'indexnow', label: 'IndexNow', icon: <Zap size={14} /> },
    { id: 'sitemap', label: 'Sitemap', icon: <Globe size={14} /> },
  ]

  return (
    <div>
      <div className="admin-page-header">
        <h2>SEO Tools</h2>
        <button className="btn btn-outline" onClick={triggerNewsFetch} disabled={fetching}>
          <RefreshCw size={14} className={fetching ? 'spin' : ''} />
          {fetching ? 'Fetching...' : 'Fetch News Now'}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`cat-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* META TAB */}
      {activeTab === 'meta' && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Per-Page Meta Tags</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              {PAGES.map(p => (
                <button
                  key={p}
                  className={`cat-tab ${activePage === p ? 'active' : ''}`}
                  onClick={() => setActivePage(p)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label>Meta Title</label>
              <input
                value={seoData.metaTitle || ''}
                onChange={e => setSeoData({ ...seoData, metaTitle: e.target.value })}
                placeholder={`NaijaPortal — ${activePage} page title`}
              />
              <span style={{ fontSize: 11, color: seoData.metaTitle?.length > 60 ? 'red' : 'var(--ink-muted)' }}>
                {seoData.metaTitle?.length || 0}/60 characters (ideal: 50–60)
              </span>
            </div>
            <div className="form-group">
              <label>Meta Description</label>
              <textarea
                value={seoData.metaDescription || ''}
                onChange={e => setSeoData({ ...seoData, metaDescription: e.target.value })}
                placeholder="Page description for Google search results..."
                style={{ minHeight: 80 }}
              />
              <span style={{ fontSize: 11, color: seoData.metaDescription?.length > 160 ? 'red' : 'var(--ink-muted)' }}>
                {seoData.metaDescription?.length || 0}/160 characters (ideal: 120–160)
              </span>
            </div>
            <div className="form-group">
              <label>Meta Keywords</label>
              <input
                value={seoData.metaKeywords || ''}
                onChange={e => setSeoData({ ...seoData, metaKeywords: e.target.value })}
                placeholder="nigeria news, naija news today, ..."
              />
            </div>
            <div className="form-group">
              <label>OG Image URL</label>
              <input
                value={seoData.ogImage || ''}
                onChange={e => setSeoData({ ...seoData, ogImage: e.target.value })}
                placeholder="https://naijaPortal.com/og-image.jpg"
              />
            </div>

            {/* OG Preview */}
            {(seoData.metaTitle || seoData.metaDescription) && (
              <div style={{ background: 'var(--beige-white)', border: '1px solid var(--border)', borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 11, color: 'var(--ink-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Google Preview</p>
                <p style={{ fontSize: 12, color: '#006621', marginBottom: 2 }}>naijaPortal.com › {activePage}</p>
                <p style={{ fontSize: 16, color: '#1a0dab', fontWeight: 500, marginBottom: 4 }}>{seoData.metaTitle || 'Page Title'}</p>
                <p style={{ fontSize: 13, color: '#545454', lineHeight: 1.5 }}>{seoData.metaDescription || 'Meta description will appear here...'}</p>
              </div>
            )}

            <button className="btn btn-primary" onClick={saveMeta} disabled={saving} style={{ alignSelf: 'flex-start' }}>
              <Save size={14} /> {saving ? 'Saving...' : 'Save SEO Settings'}
            </button>
          </div>
        </div>
      )}

      {/* SCHEMA TAB */}
      {activeTab === 'schema' && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>JSON-LD Structured Data</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              {PAGES.map(p => (
                <button key={p} className={`cat-tab ${activePage === p ? 'active' : ''}`} onClick={() => setActivePage(p)} style={{ textTransform: 'capitalize' }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
              JSON-LD schema helps Google understand your content and show rich results. Paste valid JSON-LD below.
            </p>
            <div className="form-group">
              <label>Schema JSON-LD</label>
              <textarea
                value={seoData.schema || ''}
                onChange={e => setSeoData({ ...seoData, schema: e.target.value })}
                placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "WebSite",\n  "name": "NaijaPortal"\n}`}
                style={{ minHeight: 240, fontFamily: 'var(--font-mono)', fontSize: 12 }}
              />
            </div>
            <button className="btn btn-primary" onClick={saveMeta} disabled={saving} style={{ alignSelf: 'flex-start' }}>
              <Save size={14} /> {saving ? 'Saving...' : 'Save Schema'}
            </button>
          </div>
        </div>
      )}

      {/* ROBOTS TAB */}
      {activeTab === 'robots' && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>robots.txt Editor</h3>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
              Controls which pages search engines can crawl. Admin routes are automatically excluded.
            </p>
            <textarea
              value={robots}
              onChange={e => setRobots(e.target.value)}
              style={{ minHeight: 200, fontFamily: 'var(--font-mono)', fontSize: 13, padding: 14, border: '1px solid var(--border)', borderRadius: 8, background: 'var(--beige-white)', outline: 'none' }}
            />
            <button className="btn btn-primary" onClick={saveRobots} disabled={saving} style={{ alignSelf: 'flex-start' }}>
              <Save size={14} /> {saving ? 'Saving...' : 'Save robots.txt'}
            </button>
          </div>
        </div>
      )}

      {/* INDEXNOW TAB */}
      {activeTab === 'indexnow' && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>IndexNow — Instant Search Engine Submission</h3>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
              IndexNow notifies Bing, Yandex, and other search engines instantly when you publish new content. Add one URL per line.
            </p>
            <div className="form-group">
              <label>URLs to Submit (one per line)</label>
              <textarea
                value={indexNowUrls}
                onChange={e => setIndexNowUrls(e.target.value)}
                style={{ minHeight: 160, fontFamily: 'var(--font-mono)', fontSize: 12 }}
              />
            </div>
            <button className="btn btn-primary" onClick={pingIndexNow} disabled={pinging} style={{ alignSelf: 'flex-start' }}>
              <Zap size={14} /> {pinging ? 'Pinging...' : 'Submit to IndexNow'}
            </button>
          </div>
        </div>
      )}

      {/* SITEMAP TAB */}
      {activeTab === 'sitemap' && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Sitemap</h3>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
              Your sitemap is auto-generated dynamically and always up to date.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Globe size={14} /> View sitemap.xml
              </a>
              <a
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Open Google Search Console
              </a>
            </div>
            <div style={{ background: 'var(--beige-white)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
              <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--ink-soft)' }}>
                Submit this URL to Google Search Console:<br />
                <strong style={{ color: 'var(--green-deep)' }}>https://naijaPortal.com/sitemap.xml</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
