import { useState } from 'react'
import { Save, MonitorPlay, Info } from 'lucide-react'
import toast from 'react-hot-toast'

const AD_SLOTS = [
  { id: 'leaderboard', label: 'Leaderboard (728×90)', pages: 'All pages — top of page', size: '728×90' },
  { id: 'rectangle', label: 'Rectangle (300×250)', pages: 'Sidebar + between articles', size: '300×250' },
  { id: 'banner', label: 'Mobile Banner (320×50)', pages: 'Mobile — bottom of page', size: '320×50' },
  { id: 'wide', label: 'Wide Banner (100%×90)', pages: 'Between every 6 news articles', size: 'Full width' },
]

export default function AdminAds() {
  const [adClient, setAdClient] = useState('ca-pub-XXXXXXXXXXXXXXXX')
  const [slots, setSlots] = useState({
    leaderboard: '1234567890',
    rectangle: '0987654321',
    banner: '1122334455',
    wide: '5566778899',
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // In production this would save to backend/env
    setSaved(true)
    toast.success('Ad slot IDs saved! Update AdSlot.jsx with these values.')
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div>
      <div className="admin-page-header">
        <h2>AdSense Ad Slots</h2>
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={14} /> {saved ? 'Saved!' : 'Save Ad Settings'}
        </button>
      </div>

      {/* Info banner */}
      <div style={{ background: 'var(--beige-light)', border: '1px solid var(--beige-dark)', borderRadius: 10, padding: 16, marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <Info size={18} style={{ color: 'var(--green-deep)', flexShrink: 0, marginTop: 2 }} />
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>How to activate AdSense</p>
          <ol style={{ fontSize: 13, color: 'var(--ink-soft)', paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <li>Apply at <a href="https://adsense.google.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green-deep)', fontWeight: 500 }}>adsense.google.com</a> with your NaijaPortal.com domain</li>
            <li>Get approved (usually 1–2 weeks for new sites)</li>
            <li>Copy your Publisher ID (starts with ca-pub-) and ad slot IDs below</li>
            <li>Update the <code style={{ background: 'var(--beige-mid)', padding: '1px 6px', borderRadius: 4, fontSize: 12 }}>AD_CLIENT</code> and slot IDs in <code style={{ background: 'var(--beige-mid)', padding: '1px 6px', borderRadius: 4, fontSize: 12 }}>src/components/AdSlot.jsx</code></li>
          </ol>
        </div>
      </div>

      {/* Publisher ID */}
      <div className="admin-card" style={{ marginBottom: 20 }}>
        <div className="admin-card-header">
          <h3>AdSense Publisher ID</h3>
        </div>
        <div style={{ padding: 24 }}>
          <div className="form-group">
            <label>Publisher ID (ca-pub-XXXXXXXXXXXXXXXX)</label>
            <input
              value={adClient}
              onChange={e => setAdClient(e.target.value)}
              placeholder="ca-pub-XXXXXXXXXXXXXXXX"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}
            />
            <span style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Found in Google AdSense → Account → Account information</span>
          </div>
        </div>
      </div>

      {/* Ad Slots */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Ad Slot IDs</h3>
          <span className="badge badge-beige">From Google AdSense → Ads → By ad unit</span>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {AD_SLOTS.map(slot => (
            <div key={slot.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16, background: 'var(--beige-white)', borderRadius: 10, border: '1px solid var(--border)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <MonitorPlay size={16} style={{ color: 'var(--green-deep)' }} />
                  <strong style={{ fontSize: 14 }}>{slot.label}</strong>
                </div>
                <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 4 }}>📍 {slot.pages}</p>
                <span className="badge badge-beige">{slot.size}</span>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label>Ad Slot ID</label>
                <input
                  value={slots[slot.id]}
                  onChange={e => setSlots({ ...slots, [slot.id]: e.target.value })}
                  placeholder="0000000000"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Tips */}
      <div className="admin-card" style={{ marginTop: 20 }}>
        <div className="admin-card-header">
          <h3>AdSense Revenue Tips for NaijaPortal</h3>
        </div>
        <div style={{ padding: 24 }}>
          {[
            { tip: 'Place rectangle (300×250) above the fold in sidebar', impact: 'High' },
            { tip: 'Insert in-article ads every 6 news cards', impact: 'High' },
            { tip: 'Mobile banner at bottom of page stays visible longest', impact: 'Medium' },
            { tip: 'Enable Auto ads after manual placement is working', impact: 'Medium' },
            { tip: 'High-traffic times: mornings (6–9am) and evenings (6–9pm) in Nigeria', impact: 'Info' },
            { tip: 'Loan comparator pages earn 2–3× more per click than news pages', impact: 'High' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--beige-light)' }}>
              <span style={{ fontSize: 13, color: 'var(--ink-soft)' }}>💡 {item.tip}</span>
              <span className={`badge ${item.impact === 'High' ? 'badge-green' : 'badge-beige'}`}>{item.impact}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
