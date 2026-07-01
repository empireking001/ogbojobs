import { useEffect } from 'react'

// Replace data-ad-client and data-ad-slot with your real AdSense values
const AD_CLIENT = 'ca-pub-XXXXXXXXXXXXXXXX'

const AD_SIZES = {
  leaderboard: { width: '728px', height: '90px', slot: '1234567890' },
  rectangle:   { width: '300px', height: '250px', slot: '0987654321' },
  banner:      { width: '320px', height: '50px',  slot: '1122334455' },
  wide:        { width: '100%',  height: '90px',  slot: '5566778899' },
}

export default function AdSlot({ type = 'rectangle', label = true }) {
  const size = AD_SIZES[type] || AD_SIZES.rectangle

  useEffect(() => {
    try {
      if (window.adsbygoogle) {
        window.adsbygoogle.push({})
      }
    } catch (e) {}
  }, [])

  return (
    <div className="ad-slot-wrapper" style={{ textAlign: 'center', margin: '16px 0' }}>
      {label && <p style={{ fontSize: '10px', color: 'var(--ink-muted)', marginBottom: '4px', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>ADVERTISEMENT</p>}
      <ins
        className="adsbygoogle"
        style={{ display: 'inline-block', width: size.width, height: size.height }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={size.slot}
      />
      {/* Fallback visible during development */}
      <div className="ad-slot" style={{ width: size.width, height: size.height, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span>Ad Slot</span>
        <span style={{ fontSize: '10px' }}>{size.width} × {size.height}</span>
      </div>
    </div>
  )
}
