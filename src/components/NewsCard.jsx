import { Link } from 'react-router-dom'
import { Clock, ExternalLink } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import './NewsCard.css'

export default function NewsCard({ article, featured = false }) {
  const timeAgo = article.publishedAt
    ? formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })
    : ''

  const isExternal = !article.slug
  const href = isExternal ? article.link : `/news/${article.slug}`

  return (
    <a
      href={isExternal ? href : undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`news-card ${featured ? 'news-card--featured' : ''}`}
      {...(!isExternal ? { as: Link, to: href } : {})}
    >
      {article.image && (
        <div className="news-card-img">
          <img src={article.image} alt={article.title} loading="lazy"
            onError={e => { e.target.style.display = 'none' }} />
        </div>
      )}
      <div className="news-card-body">
        <div className="news-card-meta">
          {article.category && (
            <span className="badge badge-green">{article.category}</span>
          )}
          {article.source && (
            <span className="news-source">{article.source}</span>
          )}
        </div>
        <h3 className="news-card-title">{article.title}</h3>
        {featured && article.summary && (
          <p className="news-card-summary">{article.summary}</p>
        )}
        <div className="news-card-footer">
          <span className="news-time"><Clock size={12} /> {timeAgo}</span>
          {isExternal && <ExternalLink size={12} className="ext-icon" />}
        </div>
      </div>
    </a>
  )
}
