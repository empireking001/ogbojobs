import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Clock, ArrowLeft, ExternalLink, Share2 } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import AdSlot from '../components/AdSlot'
import api from "../utils/api";
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import './NewsArticlePage.css'

export default function NewsArticlePage() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get(`/api/news/${slug}`)
      .then(r => {
        setArticle(r.data)
        // Fetch related by category
        return api.get(`/api/news?category=${r.data.category}&limit=4`)
      })
      .then(r => setRelated(r.data.articles?.filter(a => a.slug !== slug).slice(0, 3) || []))
      .catch(() => setArticle(null))
      .finally(() => setLoading(false))
  }, [slug])

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      await navigator.share({ title: article?.title, url })
    } else {
      navigator.clipboard.writeText(url)
      toast.success('Link copied!')
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 100 }}>
      <div className="spinner" />
    </div>
  )

  if (!article) return (
    <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h2>Article not found</h2>
      <Link to="/news" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
        <ArrowLeft size={15} /> Back to News
      </Link>
    </div>
  )

  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.title,
    "description": article.summary,
    "image": article.image,
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt,
    "publisher": {
      "@type": "Organization",
      "name": "NaijaPortal",
      "url": "https://naijaPortal.com"
    },
    "author": {
      "@type": "Organization",
      "name": article.source
    }
  }

  return (
    <>
      <SEOHead
        title={article.metaTitle || article.title}
        description={article.metaDescription || article.summary}
        keywords={article.metaKeywords || `${article.category} Nigeria, ${article.source}, Nigerian news`}
        canonical={`https://naijaPortal.com/news/${article.slug}`}
        image={article.image}
        type="article"
        schema={schema}
      />

      <div className="article-page">
        <div className="container article-inner">
          <main className="article-main">
            {/* Breadcrumb */}
            <div className="article-breadcrumb">
              <Link to="/news">News</Link>
              <span>/</span>
              <span>{article.category}</span>
            </div>

            {/* Meta */}
            <div className="article-meta">
              <span className="badge badge-green">{article.category}</span>
              <span className="article-source">{article.source}</span>
              {article.publishedAt && (
                <span className="article-time">
                  <Clock size={12} />
                  {format(new Date(article.publishedAt), 'dd MMM yyyy, hh:mm a')}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="article-title">{article.title}</h1>

            {/* Summary */}
            {article.summary && (
              <p className="article-summary">{article.summary}</p>
            )}

            {/* Actions */}
            <div className="article-actions">
              <button className="btn btn-outline" onClick={handleShare} style={{ fontSize: 13, padding: '8px 16px' }}>
                <Share2 size={14} /> Share
              </button>
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ fontSize: 13, padding: '8px 16px' }}
              >
                Read Full Article on {article.source} <ExternalLink size={13} />
              </a>
            </div>

            {/* Hero image */}
            {article.image && (
              <div className="article-image">
                <img src={article.image} alt={article.title}
                  onError={e => e.target.style.display = 'none'} />
              </div>
            )}

            <AdSlot type="rectangle" />

            {/* Content */}
            {article.content && (
              <div className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }} />
            )}

            {/* Source CTA */}
            <div className="article-source-cta">
              <p>This article was sourced from <strong>{article.source}</strong>. Read the complete story on their website.</p>
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Continue Reading on {article.source} <ExternalLink size={13} />
              </a>
            </div>

            <AdSlot type="wide" />

            {/* Related Articles */}
            {related.length > 0 && (
              <div className="related-articles">
                <h3>Related Articles</h3>
                <div className="related-grid">
                  {related.map(a => (
                    <Link key={a._id} to={`/news/${a.slug}`} className="related-card">
                      {a.image && <img src={a.image} alt={a.title} onError={e => e.target.style.display='none'} />}
                      <div>
                        <span className="badge badge-green" style={{ marginBottom: 6, display: 'inline-block' }}>{a.category}</span>
                        <h4>{a.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </main>

          {/* Sidebar */}
          <aside className="article-sidebar">
            <AdSlot type="rectangle" />
            <div className="sidebar-widget">
              <h4 className="widget-title">More from {article.source}</h4>
              <div style={{ padding: '8px 0' }}>
                <Link to={`/news?source=${encodeURIComponent(article.source)}`} className="source-item">
                  View all {article.source} articles →
                </Link>
              </div>
            </div>
            <div className="sidebar-widget">
              <h4 className="widget-title">Explore NaijaPortal</h4>
              {[
                { to: '/loans', label: '💰 Compare Loans' },
                { to: '/scholarships', label: '🎓 Find Scholarships' },
                { to: '/news?cat=Business', label: '📈 Business News' },
                { to: '/news?cat=Politics', label: '🏛 Politics' },
              ].map(l => (
                <Link key={l.to} to={l.to} className="source-item">{l.label}</Link>
              ))}
            </div>
            <AdSlot type="rectangle" />
          </aside>
        </div>
      </div>
    </>
  )
}
