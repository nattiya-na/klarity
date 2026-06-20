import { useState, useEffect, useRef } from 'react'

const RING = 326.7  // 2π × 52

export default function FreezeOverlay({ onDismiss }) {
  const [breathing,   setBreathing]  = useState(false)
  const [breatheLeft, setBreatheLeft] = useState(5)
  const timerRef = useRef(null)

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current) }, [])

  const startBreathe = () => {
    if (timerRef.current) return
    setBreathing(true)
    setBreatheLeft(5)
    timerRef.current = setInterval(() => {
      setBreatheLeft(n => {
        if (n <= 1) {
          clearInterval(timerRef.current)
          timerRef.current = null
          setBreathing(false)
          return 5
        }
        return n - 1
      })
    }, 1000)
  }

  const handleDismiss = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null }
    onDismiss()
  }

  const ringOffset = +(RING * (breatheLeft / 5)).toFixed(1)

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(7,12,24,.55)', backdropFilter: 'blur(10px)',
    }}>
      <div style={{
        background: '#fff', borderRadius: 26, padding: '40px 44px',
        width: 392, textAlign: 'center', boxShadow: '0 30px 90px rgba(0,0,0,.45)',
      }}>
        <div style={{ fontSize: 48, animation: 'floaty 3s ease-in-out infinite' }}>🌬️</div>
        <h2 style={{ fontSize: 23, fontWeight: 700, margin: '14px 0 8px', color: '#0F1F3D' }}>หยุดสักครู่...</h2>
        <p style={{ fontSize: 14, color: '#5A6B85', margin: '0 0 26px', lineHeight: 1.6 }}>
          ระบบตรวจพบสัญญาณความตึงเครียด<br />มาหายใจเข้าลึก ๆ ไปด้วยกัน
        </p>

        {breathing ? (
          <div style={{ position: 'relative', width: 128, height: 128, margin: '0 auto 24px' }}>
            <svg width="128" height="128" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="64" cy="64" r="52" fill="none" stroke="#EEF1F6" strokeWidth="9" />
              <circle cx="64" cy="64" r="52" fill="none" stroke="#3B6FE0" strokeWidth="9"
                strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 1s linear' }} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: '#0F1F3D', fontFamily: 'Inter' }}>{breatheLeft}</div>
              <div style={{ fontSize: 11, color: '#7A8AA3' }}>หายใจเข้า · ออก</div>
            </div>
          </div>
        ) : (
          <button
            onClick={startBreathe}
            style={{
              width: '100%', background: '#1A2A44', color: '#fff', border: 'none',
              borderRadius: 13, padding: 15, fontSize: 16, fontWeight: 600,
              fontFamily: 'inherit', cursor: 'pointer', marginBottom: 12,
              boxShadow: '0 4px 14px rgba(26,42,68,.28)',
            }}
          >
            Pause &amp; Breathe
          </button>
        )}

        <button
          onClick={handleDismiss}
          style={{
            width: '100%', background: 'transparent', color: '#5A6B85',
            border: '1px solid #E2E7F0', borderRadius: 13, padding: 13,
            fontSize: 15, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer',
          }}
        >
          พร้อมแล้ว ✓
        </button>
      </div>
    </div>
  )
}
