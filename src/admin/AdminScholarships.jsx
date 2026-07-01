import { useState, useEffect } from 'react'
import { Plus, Trash2, Edit2, X, Save, CheckCircle } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

function authHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem('np_admin_token')}` }
}

const EMPTY = {
  title: '', provider: '', level: 'undergraduate', destination: 'both',
  country: '', amount: '', deadline: '', description: '',
  requirements: '', benefits: '', applyLink: '',
  category: 'international', isFeatured: false, isVerified: false,
  metaTitle: '', metaDescription: '', metaKeywords: ''
}

export default function AdminScholarships() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    axios.get('/api/scholarships?limit=100', { headers: authHeaders() })
      .then(r => setItems(r.data.scholarships || []))
      .catch(() => toast.error('Failed to load scholarships'))
      .finally(() => setLoading(false))
  }, [])

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowModal(true) }
  const openEdit = (item) => {
    setForm({
      ...item,
      deadline: item.deadline ? format(new Date(item.deadline), 'yyyy-MM-dd') : '',
      requirements: item.requirements?.join('\n') || '',
      benefits: item.benefits?.join('\n') || '',
    })
    setEditing(item._id)
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = {
        ...form,
        requirements: form.requirements.split('\n').map(r => r.trim()).filter(Boolean),
        benefits: form.benefits.split('\n').map(b => b.trim()).filter(Boolean),
        deadline: form.deadline ? new Date(form.deadline) : null,
      }
      if (editing) {
        const res = await axios.put(`/api/scholarships/${editing}`, payload, { headers: authHeaders() })
        setItems(items.map(i => i._id === editing ? res.data : i))
        toast.success('Scholarship updated!')
      } else {
        const res = await axios.post('/api/scholarships', payload, { headers: authHeaders() })
        setItems([res.data, ...items])
        toast.success('Scholarship added!')
      }
      setShowModal(false)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const deleteItem = async (id) => {
    if (!confirm('Delete this scholarship?')) return
    try {
      await axios.delete(`/api/scholarships/${id}`, { headers: authHeaders() })
      setItems(items.filter(i => i._id !== id))
      toast.success('Deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  const f = (key, val) => setForm(p => ({ ...p, [key]: val }))

  return (
    <div>
      <div className="admin-page-header">
        <h2>Scholarships</h2>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Add Scholarship</button>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>{items.length} scholarships</h3>
        </div>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Level</th>
                <th>Destination</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item._id}>
                  <td>
                    <strong>{item.title}</strong>
                    <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{item.provider}</div>
                  </td>
                  <td><span className="badge badge-beige" style={{ textTransform: 'capitalize' }}>{item.level}</span></td>
                  <td><span className="badge badge-beige" style={{ textTransform: 'capitalize' }}>{item.destination}</span></td>
                  <td style={{ fontSize: 12, color: item.deadline && new Date(item.deadline) < new Date() ? '#e53935' : 'var(--ink-soft)' }}>
                    {item.deadline ? format(new Date(item.deadline), 'dd MMM yyyy') : 'Ongoing'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {item.isFeatured && <span className="badge badge-green">Featured</span>}
                      {item.isVerified && <span className="badge badge-green">✓ Verified</span>}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEdit(item)} style={{ color: 'var(--green-deep)', padding: 4 }}><Edit2 size={15} /></button>
                      <button onClick={() => deleteItem(item._id)} style={{ color: '#e53935', padding: 4 }}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 640 }}>
            <div className="modal-header">
              <h3>{editing ? 'Edit Scholarship' : 'Add Scholarship'}</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Scholarship Title</label>
                  <input value={form.title} onChange={e => f('title', e.target.value)} placeholder="e.g. MTN Nigeria Scholarship 2026" />
                </div>
                <div className="form-group"><label>Provider / Organization</label><input value={form.provider} onChange={e => f('provider', e.target.value)} placeholder="e.g. MTN Foundation" /></div>
                <div className="form-group"><label>Amount / Value</label><input value={form.amount} onChange={e => f('amount', e.target.value)} placeholder="e.g. $20,000 per year" /></div>
                <div className="form-group">
                  <label>Level</label>
                  <select value={form.level} onChange={e => f('level', e.target.value)}>
                    {['undergraduate','postgraduate','phd','secondary','vocational','any'].map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Destination</label>
                  <select value={form.destination} onChange={e => f('destination', e.target.value)}>
                    {['local','abroad','both'].map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={e => f('category', e.target.value)}>
                    {['government','private','university','ngo','international'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Country</label><input value={form.country} onChange={e => f('country', e.target.value)} placeholder="e.g. United Kingdom" /></div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Application Deadline</label>
                  <input type="date" value={form.deadline} onChange={e => f('deadline', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={e => f('description', e.target.value)} placeholder="Full description of the scholarship..." style={{ minHeight: 100 }} />
              </div>
              <div className="form-group">
                <label>Requirements (one per line)</label>
                <textarea value={form.requirements} onChange={e => f('requirements', e.target.value)} placeholder="Nigerian citizen&#10;Minimum 2.1 GPA&#10;Age 18-30" />
              </div>
              <div className="form-group">
                <label>Benefits (one per line)</label>
                <textarea value={form.benefits} onChange={e => f('benefits', e.target.value)} placeholder="Full tuition coverage&#10;Monthly stipend&#10;Flight allowance" />
              </div>
              <div className="form-group">
                <label>Apply Link</label>
                <input value={form.applyLink} onChange={e => f('applyLink', e.target.value)} placeholder="https://..." />
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                  <input type="checkbox" checked={form.isFeatured} onChange={e => f('isFeatured', e.target.checked)} /> Featured
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                  <input type="checkbox" checked={form.isVerified} onChange={e => f('isVerified', e.target.checked)} /> Verified
                </label>
              </div>
              <div className="form-group"><label>SEO Meta Title</label><input value={form.metaTitle} onChange={e => f('metaTitle', e.target.value)} /></div>
              <div className="form-group"><label>SEO Meta Description</label><textarea value={form.metaDescription} onChange={e => f('metaDescription', e.target.value)} style={{ minHeight: 60 }} /></div>
              <div className="form-group"><label>SEO Keywords</label><input value={form.metaKeywords} onChange={e => f('metaKeywords', e.target.value)} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                <Save size={14} /> {saving ? 'Saving...' : editing ? 'Update' : 'Add Scholarship'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
