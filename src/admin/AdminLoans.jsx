import { useState, useEffect } from 'react'
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('np_admin_token')}` }
}

const EMPTY_LOAN = {
  name: '', provider: '', type: 'personal', minAmount: '', maxAmount: '',
  minTenureMonths: '', maxTenureMonths: '', interestRate: '', interestType: 'monthly',
  requirements: '', features: '', applyLink: '', affiliateLink: '',
  processingTime: '', collateral: false, isFeatured: false, rating: 0,
  metaTitle: '', metaDescription: ''
}

export default function AdminLoans() {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_LOAN)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    axios.get('/api/loans', { headers: authHeaders() })
      .then(r => setLoans(r.data.loans || []))
      .catch(() => toast.error('Failed to load loans'))
      .finally(() => setLoading(false))
  }, [])

  const openAdd = () => { setForm(EMPTY_LOAN); setEditing(null); setShowModal(true) }
  const openEdit = (loan) => {
    setForm({
      ...loan,
      requirements: loan.requirements?.join('\n') || '',
      features: loan.features?.join('\n') || '',
    })
    setEditing(loan._id)
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = {
        ...form,
        requirements: form.requirements.split('\n').map(r => r.trim()).filter(Boolean),
        features: form.features.split('\n').map(f => f.trim()).filter(Boolean),
        minAmount: Number(form.minAmount),
        maxAmount: Number(form.maxAmount),
        minTenureMonths: Number(form.minTenureMonths),
        maxTenureMonths: Number(form.maxTenureMonths),
        rating: Number(form.rating),
      }
      if (editing) {
        const res = await axios.put(`/api/loans/${editing}`, payload, { headers: authHeaders() })
        setLoans(loans.map(l => l._id === editing ? res.data : l))
        toast.success('Loan updated!')
      } else {
        const res = await axios.post('/api/loans', payload, { headers: authHeaders() })
        setLoans([res.data, ...loans])
        toast.success('Loan added!')
      }
      setShowModal(false)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const deleteLoan = async (id) => {
    if (!confirm('Delete this loan?')) return
    try {
      await axios.delete(`/api/loans/${id}`, { headers: authHeaders() })
      setLoans(loans.filter(l => l._id !== id))
      toast.success('Loan deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  const f = (key, val) => setForm(p => ({ ...p, [key]: val }))

  return (
    <div>
      <div className="admin-page-header">
        <h2>Loan Products</h2>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={15} /> Add Loan
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>{loans.length} loan products</h3>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Provider</th>
                <th>Type</th>
                <th>Amount Range</th>
                <th>Interest Rate</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loans.map(loan => (
                <tr key={loan._id}>
                  <td>
                    <strong>{loan.provider}</strong>
                    <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{loan.name}</div>
                  </td>
                  <td><span className="badge badge-beige" style={{ textTransform: 'capitalize' }}>{loan.type}</span></td>
                  <td style={{ fontSize: 12 }}>
                    ₦{Number(loan.minAmount).toLocaleString()} – ₦{Number(loan.maxAmount).toLocaleString()}
                  </td>
                  <td><strong style={{ color: 'var(--green-deep)' }}>{loan.interestRate}</strong></td>
                  <td>
                    <span className={`badge ${loan.isFeatured ? 'badge-green' : 'badge-beige'}`}>
                      {loan.isFeatured ? 'Featured' : 'Normal'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEdit(loan)} style={{ color: 'var(--green-deep)', padding: 4 }}><Edit2 size={15} /></button>
                      <button onClick={() => deleteLoan(loan._id)} style={{ color: '#e53935', padding: 4 }}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 640 }}>
            <div className="modal-header">
              <h3>{editing ? 'Edit Loan' : 'Add New Loan'}</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group"><label>Provider Name</label><input value={form.provider} onChange={e => f('provider', e.target.value)} placeholder="e.g. Carbon" /></div>
                <div className="form-group"><label>Product Name</label><input value={form.name} onChange={e => f('name', e.target.value)} placeholder="e.g. Carbon Personal Loan" /></div>
                <div className="form-group">
                  <label>Loan Type</label>
                  <select value={form.type} onChange={e => f('type', e.target.value)}>
                    {['personal','business','student','mortgage','payday'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Interest Type</label>
                  <select value={form.interestType} onChange={e => f('interestType', e.target.value)}>
                    {['monthly','annual','flat'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Min Amount (₦)</label><input type="number" value={form.minAmount} onChange={e => f('minAmount', e.target.value)} placeholder="5000" /></div>
                <div className="form-group"><label>Max Amount (₦)</label><input type="number" value={form.maxAmount} onChange={e => f('maxAmount', e.target.value)} placeholder="5000000" /></div>
                <div className="form-group"><label>Min Tenure (months)</label><input type="number" value={form.minTenureMonths} onChange={e => f('minTenureMonths', e.target.value)} /></div>
                <div className="form-group"><label>Max Tenure (months)</label><input type="number" value={form.maxTenureMonths} onChange={e => f('maxTenureMonths', e.target.value)} /></div>
                <div className="form-group"><label>Interest Rate</label><input value={form.interestRate} onChange={e => f('interestRate', e.target.value)} placeholder="e.g. 5% monthly" /></div>
                <div className="form-group"><label>Processing Time</label><input value={form.processingTime} onChange={e => f('processingTime', e.target.value)} placeholder="e.g. 24 hours" /></div>
                <div className="form-group"><label>Rating (0–5)</label><input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={e => f('rating', e.target.value)} /></div>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16, paddingTop: 24 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', margin: 0 }}>
                    <input type="checkbox" checked={form.isFeatured} onChange={e => f('isFeatured', e.target.checked)} /> Featured
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', margin: 0 }}>
                    <input type="checkbox" checked={form.collateral} onChange={e => f('collateral', e.target.checked)} /> Requires Collateral
                  </label>
                </div>
              </div>
              <div className="form-group"><label>Apply Link (original)</label><input value={form.applyLink} onChange={e => f('applyLink', e.target.value)} placeholder="https://..." /></div>
              <div className="form-group"><label>Affiliate Link (your referral link)</label><input value={form.affiliateLink} onChange={e => f('affiliateLink', e.target.value)} placeholder="https://... (earns you commission)" /></div>
              <div className="form-group"><label>Requirements (one per line)</label><textarea value={form.requirements} onChange={e => f('requirements', e.target.value)} placeholder="Valid BVN&#10;Nigerian bank account&#10;Age 18+" /></div>
              <div className="form-group"><label>Features (one per line)</label><textarea value={form.features} onChange={e => f('features', e.target.value)} placeholder="No collateral required&#10;Instant disbursement" /></div>
              <div className="form-group"><label>SEO Meta Title</label><input value={form.metaTitle} onChange={e => f('metaTitle', e.target.value)} /></div>
              <div className="form-group"><label>SEO Meta Description</label><textarea value={form.metaDescription} onChange={e => f('metaDescription', e.target.value)} style={{ minHeight: 60 }} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                <Save size={14} /> {saving ? 'Saving...' : editing ? 'Update Loan' : 'Add Loan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
