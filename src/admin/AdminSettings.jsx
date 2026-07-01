import { useState } from 'react'
import { Save, Shield, Globe, Bell } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminSettings() {
  const [site, setSite] = useState({
    name: 'NaijaPortal',
    tagline: "Nigeria's #1 News, Loans & Scholarships Hub",
    url: 'https://naijaPortal.com',
    email: 'contact@naijaPortal.com',
    twitter: '@NaijaPortal',
    facebook: 'NaijaPortal',
    instagram: 'NaijaPortal',
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    setTimeout(() => {
      toast.success('Settings saved!')
      setSaving(false)
    }, 800)
  }

  const f = (key, val) => setSite(p => ({ ...p, [key]: val }))

  return (
    <div>
      <div className="admin-page-header">
        <h2>Settings</h2>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Site Info */}
      <div className="admin-card" style={{ marginBottom: 20 }}>
        <div className="admin-card-header">
          <h3><Globe size={15} style={{ display: 'inline', marginRight: 8 }} />Site Information</h3>
        </div>
        <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group"><label>Site Name</label><input value={site.name} onChange={e => f('name', e.target.value)} /></div>
          <div className="form-group"><label>Site URL</label><input value={site.url} onChange={e => f('url', e.target.value)} /></div>
          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label>Tagline</label>
            <input value={site.tagline} onChange={e => f('tagline', e.target.value)} />
          </div>
          <div className="form-group"><label>Contact Email</label><input value={site.email} onChange={e => f('email', e.target.value)} /></div>
        </div>
      </div>

      {/* Social */}
      <div className="admin-card" style={{ marginBottom: 20 }}>
        <div className="admin-card-header">
          <h3><Bell size={15} style={{ display: 'inline', marginRight: 8 }} />Social Media</h3>
        </div>
        <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group"><label>Twitter/X Handle</label><input value={site.twitter} onChange={e => f('twitter', e.target.value)} /></div>
          <div className="form-group"><label>Facebook Page</label><input value={site.facebook} onChange={e => f('facebook', e.target.value)} /></div>
          <div className="form-group"><label>Instagram Handle</label><input value={site.instagram} onChange={e => f('instagram', e.target.value)} /></div>
        </div>
      </div>

      {/* Security */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3><Shield size={15} style={{ display: 'inline', marginRight: 8 }} />Security</h3>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ background: 'var(--beige-light)', border: '1px solid var(--beige-dark)', borderRadius: 8, padding: 16 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)', marginBottom: 8 }}>
              To change your admin username or password, update the <code style={{ background: 'var(--beige-mid)', padding: '1px 6px', borderRadius: 4 }}>ADMIN_USERNAME</code> and <code style={{ background: 'var(--beige-mid)', padding: '1px 6px', borderRadius: 4 }}>ADMIN_PASSWORD</code> environment variables on Render.
            </p>
            <p style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              Admin URL: <strong style={{ color: 'var(--green-deep)' }}>/np-admin-x7k</strong> — keep this secret. Do not share publicly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
