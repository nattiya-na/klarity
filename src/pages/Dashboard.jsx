import { useNavigate } from 'react-router-dom'

const dashStats = [
  { label: 'ระดับความกังวล',  value: '15%',       sub: '▼ ลดลง 8% จากครั้งก่อน', tone: '#1A7F4B', icon: '📉' },
  { label: 'เวลาดึงสติกลับ', value: '1.2 นาที',   sub: '▼ เร็วขึ้น 0.3 นาที',    tone: '#1A7F4B', icon: '⏱️' },
  { label: 'ความลื่นไหล',    value: '85/100',     sub: '▲ ดีขึ้นต่อเนื่อง',      tone: '#3B6FE0', icon: '🌊' },
]

const baseVals = [50, 65, 70, 80, 88]
const W = 620, padX = 34, plot = W - 2 * padX, step = plot / 5
const yFor = v => 200 - ((v - 40) / 60) * 176
const xFor = i => padX + step * i
const pts5 = baseVals.map((v, i) => ({ x: +xFor(i).toFixed(1), y: +yFor(v).toFixed(1) }))
const pt6  = { x: +xFor(5).toFixed(1), y: +yFor(92).toFixed(1) }

function buildPaths(pts) {
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join(' ')
  const last  = pts[pts.length - 1]
  const area  = line + ' L' + last.x + ' 200 L' + pts[0].x + ' 200 Z'
  return { line, area }
}

export default function Dashboard({ showSixth }) {
  const navigate  = useNavigate()
  const allPts    = showSixth ? [...pts5, pt6] : pts5
  const { line: linePath, area: areaPath } = buildPaths(allPts)
  const sx = pt6.x, sy = pt6.y

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-7" style={{ gap: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, color: '#0F1F3D' }}>
            ยินดีต้อนรับกลับมา, คุณนิสิต! 👋
          </h1>
          <p style={{ margin: '7px 0 0', color: '#5A6B85', fontSize: 15 }}>
            พร้อมฝึกซ้อมสัมภาษณ์เพื่อก้าวข้ามความกังวลแล้วหรือยัง
          </p>
        </div>
        <button
          onClick={() => navigate('/practice')}
          style={{
            background: '#1A2A44', color: '#fff', border: 'none', borderRadius: 11,
            padding: '13px 22px', fontSize: 15, fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
            boxShadow: '0 4px 14px rgba(26,42,68,.28)',
          }}
        >
          ▶ เริ่มฝึกซ้อมใหม่
        </button>
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: 24, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, minWidth: 0 }}>
          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {dashStats.map(stat => (
              <div key={stat.label} style={{
                background: '#fff', borderRadius: 16, padding: 18,
                boxShadow: '0 1px 3px rgba(16,31,61,.06)', border: '1px solid #EEF1F6',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: '#5A6B85' }}>{stat.label}</span>
                  <span style={{ fontSize: 16 }}>{stat.icon}</span>
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, margin: '10px 0 5px', color: '#0F1F3D', letterSpacing: '-.5px' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: stat.tone, fontWeight: 600 }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div style={{
            background: '#fff', borderRadius: 16, padding: '22px 24px',
            boxShadow: '0 1px 3px rgba(16,31,61,.06)', border: '1px solid #EEF1F6',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#0F1F3D' }}>Confidence Trend</div>
                <div style={{ fontSize: 12, color: '#7A8AA3', marginTop: 2 }}>ความมั่นใจของคุณดีขึ้นในทุกครั้งที่ฝึก</div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12, color: '#1A7F4B', fontWeight: 700,
                background: '#E8F8F0', padding: '6px 11px', borderRadius: 20,
              }}>
                ▲ +42 จุด
              </div>
            </div>

            <svg viewBox="0 0 620 240" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <linearGradient id="confGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#3B6FE0" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#3B6FE0" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[24, 82.7, 141.3, 200].map(y => (
                <line key={y} x1="34" y1={y} x2="586" y2={y} stroke="#F0F3F8" strokeWidth="1" />
              ))}
              <path d={areaPath} fill="url(#confGrad)" />
              <path d={linePath} fill="none" stroke="#3B6FE0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {pts5.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="5" fill="#fff" stroke="#3B6FE0" strokeWidth="3" />
              ))}
              {showSixth && (
                <g>
                  <circle cx={sx} cy={sy} r="13" fill="#16A34A"
                    style={{ transformOrigin: `${sx}px ${sy}px`, animation: 'celebPulse 1.7s ease-out infinite' }} />
                  <circle cx={sx} cy={sy} r="6" fill="#16A34A" stroke="#fff" strokeWidth="3"
                    style={{ animation: 'popIn .4s ease-out' }} />
                  <rect x={sx - 23} y={sy - 42} width="46" height="25" rx="12.5" fill="#16A34A"
                    style={{ animation: 'popIn .4s ease-out' }} />
                  <text x={sx} y={sy - 25} fill="#fff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Inter">
                    92 🎉
                  </text>
                </g>
              )}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 30px 0', fontSize: 11, color: '#9AA8BE' }}>
              <span>ครั้งที่ 1</span><span>2</span><span>3</span><span>4</span><span>5</span>
              {showSixth && <span>วันนี้</span>}
            </div>
          </div>
        </div>

        {/* AI Counselor panel */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: 22,
          boxShadow: '0 1px 3px rgba(16,31,61,.06)', border: '1px solid #EEF1F6',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9, background: '#EEF3FE',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}>🧭</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#0F1F3D' }}>AI Counselor</div>
              <div style={{ fontSize: 11, color: '#7A8AA3' }}>สรุปจากเซสชันล่าสุด</div>
            </div>
          </div>
          <div style={{ background: '#ECFDF3', border: '1px solid #ABEFC6', borderRadius: 12, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#067647', marginBottom: 7 }}>
              ✓ จุดเด่น
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: '#1A4732' }}>
              คุณจัดการคำถามกดดันได้ดีมาก ไม่แสดงอาการตื่นตระหนกทางน้ำเสียงเลย
            </div>
          </div>
          <div style={{ background: '#FFFAEB', border: '1px solid #FEDF89', borderRadius: 12, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#B54708', marginBottom: 7 }}>
              ⚡ จุดที่ควรปรับปรุง
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: '#6B4318' }}>
              ลองใช้ Pause &amp; Breathe ก่อนตอบ จะช่วยลดคำว่า 'อ่อ... อ่า...' ได้ครับ
            </div>
          </div>
          <button
            onClick={() => navigate('/practice')}
            style={{
              marginTop: 2, background: '#F4F6FA', color: '#1A2A44',
              border: '1px solid #E2E7F0', borderRadius: 11, padding: 11,
              fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer',
            }}
          >
            ฝึกซ้อมต่อ →
          </button>
        </div>
      </div>
    </div>
  )
}
