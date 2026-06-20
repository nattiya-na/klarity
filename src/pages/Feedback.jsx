import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const fbStats = [
  { label: 'Anxiety Index',  th: 'ดัชนีความกังวล',   value: '12%',      tone: '#1A7F4B', delta: 'ดีขึ้น 3%' },
  { label: 'Recovery Time',  th: 'เวลาดึงสติกลับ',    value: '0.9 นาที', tone: '#1A7F4B', delta: 'เร็วขึ้น 0.3 นาที' },
  { label: 'Smoothness',     th: 'ความลื่นไหล',        value: '90/100',   tone: '#3B6FE0', delta: 'เพิ่มขึ้น 5 จุด' },
]

const tlEmoji = ['😐','😐','😰','😐','👁️','😰','😐','👁️','😐','😐']
const tlBg    = { '😐': '#D6F3E2', '😰': '#FDEBD0', '👁️': '#DCE7FB' }

export default function Feedback({ onDone }) {
  const navigate = useNavigate()

  useEffect(() => { onDone?.() }, [])

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, gap: 16 }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 12, fontWeight: 700, color: '#1A7F4B',
            background: '#E8F8F0', padding: '5px 11px', borderRadius: 20, marginBottom: 10,
          }}>
            ✓ เซสชันเสร็จสมบูรณ์
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, color: '#0F1F3D' }}>ผลการฝึกซ้อม</h1>
          <p style={{ margin: '6px 0 0', color: '#5A6B85', fontSize: 15 }}>
            โหมด Stress · 3 คำถาม · ใช้ Pause &amp; Breathe 1 ครั้ง
          </p>
        </div>
        <button
          onClick={() => navigate('/')}
          style={{
            background: '#1A2A44', color: '#fff', border: 'none', borderRadius: 11,
            padding: '13px 22px', fontSize: 15, fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
            boxShadow: '0 4px 14px rgba(26,42,68,.28)',
          }}
        >
          ดูแดชบอร์ด →
        </button>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 20 }}>
        {fbStats.map(stat => (
          <div key={stat.label} style={{
            background: '#fff', borderRadius: 16, padding: '18px 20px',
            boxShadow: '0 1px 3px rgba(16,31,61,.06)', border: '1px solid #EEF1F6',
          }}>
            <div style={{ fontSize: 13, color: '#8392A8', fontFamily: 'Inter', fontWeight: 600 }}>{stat.label}</div>
            <div style={{ fontSize: 12, color: '#5A6B85', marginTop: 1 }}>{stat.th}</div>
            <div style={{ fontSize: 30, fontWeight: 700, margin: '12px 0 8px', color: '#0F1F3D', letterSpacing: '-.5px' }}>
              {stat.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: stat.tone, fontWeight: 600 }}>
              ▲ {stat.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Facial timeline */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '22px 24px',
        boxShadow: '0 1px 3px rgba(16,31,61,.06)', border: '1px solid #EEF1F6', marginBottom: 20,
      }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#0F1F3D', marginBottom: 3 }}>สรุปการแสดงสีหน้า</div>
        <div style={{ fontSize: 12, color: '#7A8AA3', marginBottom: 18 }}>ไทม์ไลน์อารมณ์ที่ตรวจจับได้ตลอดเซสชัน</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          {tlEmoji.map((e, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: '100%', height: 38, borderRadius: 8, background: tlBg[e],
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>{e}</div>
              <div style={{ fontSize: 10, color: '#9AA8BE', fontFamily: 'Inter' }}>{i * 30}s</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: 18, paddingTop: 16, borderTop: '1px solid #F0F3F8' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5A6B85' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#D6F3E2', display: 'inline-block' }} />
            😐 เป็นธรรมชาติ 62%
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5A6B85' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#FDEBD0', display: 'inline-block' }} />
            😰 ตึงเครียด 21%
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5A6B85' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#DCE7FB', display: 'inline-block' }} />
            👁️ สบตา 17%
          </div>
        </div>
      </div>

      {/* Strength / Improvement */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#ECFDF3', border: '1px solid #ABEFC6', borderRadius: 16, padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: '#067647', marginBottom: 10 }}>
            ✓ สิ่งที่ทำได้ยอดเยี่ยม
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.65, color: '#1A4732' }}>
            คุณจัดการคำถามกดดันได้ดีมาก ไม่แสดงอาการตื่นตระหนกทางน้ำเสียงเลย
          </div>
        </div>
        <div style={{ background: '#FFFAEB', border: '1px solid #FEDF89', borderRadius: 16, padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: '#B54708', marginBottom: 10 }}>
            ⚡ จุดที่ควรปรับปรุง
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.65, color: '#6B4318' }}>
            ลองใช้ Pause &amp; Breathe ก่อนตอบ จะช่วยลดคำว่า 'อ่อ... อ่า...' ได้ครับ
          </div>
        </div>
      </div>
    </div>
  )
}
