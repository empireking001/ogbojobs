import { useState, useEffect } from 'react'
import { Landmark, ExternalLink, CheckCircle, Star, Filter, ChevronDown } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import AdSlot from '../components/AdSlot'
import api from "../utils/api";
import './LoansPage.css'

const TYPES = ['All', 'personal', 'business', 'student', 'mortgage', 'payday']
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured First' },
  { value: 'rate_asc', label: 'Lowest Interest' },
  { value: 'amount_desc', label: 'Highest Amount' },
  { value: 'newest', label: 'Newest' },
]

export default function LoansPage() {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('featured')
  const [collateral, setCollateral] = useState('any')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    setLoading(true)
    const params = { sort }
    if (type !== 'All') params.type = type
    if (collateral !== 'any') params.collateral = collateral
    api.get('/api/loans', { params })
      .then(r => setLoans(r.data.loans || []))
      .catch(() => setLoans([]))
      .finally(() => setLoading(false))
  }, [type, sort, collateral])

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Nigerian Loan Comparator",
    "description": "Compare loan rates from top Nigerian fintechs and banks",
    "url": "https://naijaPortal.com/loans"
  }

  const stars = (rating) => Array.from({ length: 5 }, (_, i) => (
    <Star key={i} size={12} fill={i < Math.round(rating) ? 'currentColor' : 'none'} />
  ))

  return (
    <>
      <SEOHead
        title="Nigerian Loan Comparator — Compare Rates from Carbon, FairMoney & More"
        description="Compare interest rates, loan amounts, and eligibility from top Nigerian fintechs. Find the cheapest loan for you — free on NaijaPortal."
        keywords="Nigerian loans, loan comparator Nigeria, Carbon loan, FairMoney, PalmCredit, cheapest loan Nigeria"
        canonical="https://naijaPortal.com/loans"
        schema={schema}
      />

      <div className="loans-page">
        {/* Header */}
        <div className="loans-header">
          <div className="container loans-header-inner">
            <div>
              <span className="section-label">Loan Comparator</span>
              <h1 className="section-title">Find the Best Loan in Nigeria</h1>
              <div className="divider" />
              <p style={{ color: 'var(--ink-soft)', fontSize: 14, maxWidth: 500 }}>
                Compare interest rates, amounts, and eligibility across top Nigerian fintechs and banks. Click "Apply" to go directly to the lender.
              </p>
            </div>
            <div className="loans-header-stats">
              <div className="loan-stat"><span>{loans.length}+</span><small>Loan Products</small></div>
              <div className="loan-stat"><span>Free</span><small>No Hidden Fees</small></div>
              <div className="loan-stat"><span>Live</span><small>Updated Rates</small></div>
            </div>
          </div>
        </div>

        <div className="container" style={{ marginTop: 16 }}>
          <AdSlot type="leaderboard" />
        </div>

        {/* Filters */}
        <div className="loans-toolbar">
          <div className="container loans-toolbar-inner">
            <div className="filter-group">
              <span className="filter-label"><Filter size={13} /> Type:</span>
              {TYPES.map(t => (
                <button
                  key={t}
                  className={`cat-tab ${type === t ? 'active' : ''}`}
                  onClick={() => setType(t)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-label">Collateral:</span>
              {[{ v: 'any', l: 'Any' }, { v: 'false', l: 'None Required' }, { v: 'true', l: 'Required' }].map(o => (
                <button key={o.v} className={`cat-tab ${collateral === o.v ? 'active' : ''}`} onClick={() => setCollateral(o.v)}>{o.l}</button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-label">Sort:</span>
              <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Loans List */}
        <div className="container loans-body">
          <div className="loans-main">
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><div className="spinner" /></div>
            ) : loans.length === 0 ? (
              <div className="empty-state"><Landmark size={40} /><p>No loans found for this filter.</p></div>
            ) : (
              <div className="loans-list">
                {loans.map((loan, i) => (
                  <div key={loan._id}>
                    <div className={`loan-card ${loan.isFeatured ? 'loan-card--featured' : ''} ${expanded === loan._id ? 'loan-card--expanded' : ''}`}>
                      {loan.isFeatured && <div className="featured-badge">⭐ Featured</div>}

                      <div className="loan-card-main">
                        {/* Provider */}
                        <div className="loan-provider">
                          <div className="loan-logo">
                            {loan.logo
                              ? <img src={loan.logo} alt={loan.provider} />
                              : <span>{loan.provider[0]}</span>
                            }
                          </div>
                          <div>
                            <strong>{loan.provider}</strong>
                            <p style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{loan.name}</p>
                            <div className="loan-stars" style={{ color: 'var(--green-mid)' }}>
                              {stars(loan.rating)}
                              <span style={{ fontSize: 11, marginLeft: 4 }}>{loan.rating?.toFixed(1)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Key stats */}
                        <div className="loan-stats">
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Interest Rate</span>
                            <span className="loan-stat-value interest">
                              {loan.interestRate}
                              <small>/{loan.interestType}</small>
                            </span>
                          </div>
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Max Amount</span>
                            <span className="loan-stat-value">₦{Number(loan.maxAmount).toLocaleString()}</span>
                          </div>
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Min Amount</span>
                            <span className="loan-stat-value">₦{Number(loan.minAmount).toLocaleString()}</span>
                          </div>
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Tenure</span>
                            <span className="loan-stat-value">
                              {loan.minTenureMonths}–{loan.maxTenureMonths} months
                            </span>
                          </div>
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Processing</span>
                            <span className="loan-stat-value">{loan.processingTime || 'N/A'}</span>
                          </div>
                          <div className="loan-stat-item">
                            <span className="loan-stat-label">Collateral</span>
                            <span className="loan-stat-value" style={{ color: loan.collateral ? '#e53935' : 'var(--green-deep)' }}>
                              {loan.collateral ? 'Required' : 'Not Required'}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="loan-actions">
                          <a
                            href={loan.affiliateLink || loan.applyLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                          >
                            Apply Now <ExternalLink size={13} />
                          </a>
                          <button
                            className="btn btn-outline"
                            onClick={() => setExpanded(expanded === loan._id ? null : loan._id)}
                          >
                            Details <ChevronDown size={13} style={{ transform: expanded === loan._id ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
                          </button>
                        </div>
                      </div>

                      {/* Expanded details */}
                      {expanded === loan._id && (
                        <div className="loan-details">
                          <div className="loan-details-grid">
                            {loan.requirements?.length > 0 && (
                              <div>
                                <h4>Requirements</h4>
                                <ul>
                                  {loan.requirements.map((r, i) => (
                                    <li key={i}><CheckCircle size={13} style={{ color: 'var(--green-deep)' }} />{r}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {loan.features?.length > 0 && (
                              <div>
                                <h4>Features</h4>
                                <ul>
                                  {loan.features.map((f, i) => (
                                    <li key={i}><CheckCircle size={13} style={{ color: 'var(--green-deep)' }} />{f}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    {/* Ad every 5 loans */}
                    {(i + 1) % 5 === 0 && <AdSlot type="wide" />}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="loans-sidebar">
            <AdSlot type="rectangle" />
            <div className="sidebar-widget">
              <h4 className="widget-title">Loan Tips</h4>
              {[
                'Compare total repayment, not just interest rate',
                'Check for hidden processing fees before applying',
                'Lower loan amounts get approved faster',
                'BVN is required by all licensed Nigerian lenders',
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
