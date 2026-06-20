import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import FreezeOverlay from '../components/FreezeOverlay'

const scenarioDefs = [
  { id: 'general',    label: 'ทั่วไป' },
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'stress',     label: 'Stress' },
]

const questions = {
  general:    ['เล่าเกี่ยวกับตัวคุณให้เราฟังหน่อย', 'ทำไมคุณถึงสนใจตำแหน่งนี้', 'คุณมองตัวเองอย่างไรในอีก 5 ปีข้างหน้า'],
  behavioral: ['เล่าถึงครั้งที่คุณทำงานเป็นทีมแล้วเกิดความขัดแย้ง', 'ยกตัวอย่างเป้าหมายที่ท้าทายที่คุณทำสำเร็จ', 'เมื่อเจองานที่กดดันมาก คุณจัดลำดับความสำคัญอย่างไร'],
  stress:     ['ทำไมเราถึงควรจ้างคุณ ในเมื่อคนอื่นเก่งกว่า?', 'เล่าถึงความล้มเหลวครั้งใหญ่ที่สุดของคุณ', 'ถ้าเราปฏิเสธคุณวันนี้ คุณคิดว่าเป็นเพราะอะไร?'],
}

// Mock answers per scenario/question (typewriter fallback when mic unavailable)
const mockAnswers = {
  general: [
    'ผมชื่อนิสิตครับ จบด้านวิศวกรรมคอมพิวเตอร์ สนใจการสร้างผลิตภัณฑ์ที่ช่วยแก้ปัญหาจริงให้ผู้ใช้ ที่ผ่านมาผมพัฒนาแอปและชอบเรียนรู้สิ่งใหม่อยู่เสมอ',
    'ผมสนใจตำแหน่งนี้เพราะตรงกับสิ่งที่ผมถนัดและอยากเติบโต ผมชอบวิสัยทัศน์ของบริษัทและเชื่อว่าจะได้เรียนรู้พร้อมสร้างผลกระทบที่มีความหมายครับ',
    'ในอีกห้าปี ผมอยากเติบโตเป็นผู้นำทีมที่ช่วยพัฒนาคนรุ่นใหม่ และมีส่วนผลักดันผลิตภัณฑ์ให้เติบโตอย่างยั่งยืนครับ',
  ],
  behavioral: [
    'เคยมีครั้งที่ทีมเห็นต่างเรื่องทิศทางงาน ผมเลือกรับฟังทุกฝ่ายก่อน แล้วชวนคุยด้วยข้อมูล สุดท้ายเราหาจุดร่วมได้และงานออกมาดีกว่าเดิมครับ',
    'เป้าหมายที่ท้าทายคือการเรียนรู้เทคโนโลยีใหม่ภายในหนึ่งเดือนเพื่อส่งงานให้ทัน ผมแบ่งเวลาฝึกทุกวันและขอคำแนะนำจากรุ่นพี่ จนทำสำเร็จครับ',
    'เวลาเจองานกดดัน ผมจะลิสต์งานทั้งหมดแล้วจัดลำดับตามผลกระทบและเดดไลน์ โฟกัสทีละอย่าง และสื่อสารกับทีมเสมอครับ',
  ],
  stress: [
    'เหตุผลที่ควรจ้างผมไม่ใช่เพราะผมเก่งกว่าทุกคน แต่เพราะผมเรียนรู้เร็วและพร้อมทุ่มเทเต็มที่ครับ ผมเชื่อว่าทัศนคติและความตั้งใจจะพาทีมไปได้ไกล',
    'ความล้มเหลวครั้งใหญ่ของผมคือโปรเจกต์แรกที่ดูแลแล้วส่งงานไม่ทัน ผมเรียนรู้ว่าต้องวางแผนและสื่อสารกับทีมให้ชัดเจนขึ้น หลังจากนั้นผมไม่เคยพลาดเดดไลน์อีกเลยครับ',
    'ถ้าถูกปฏิเสธ ผมคิดว่าอาจเป็นเรื่องประสบการณ์บางด้านที่ยังไม่ตรงนัก แต่ผมพร้อมพัฒนาและพิสูจน์ตัวเอง ผมจะขอฟีดแบ็กเพื่อกลับมาให้ดีขึ้นครับ',
  ],
}

const facials = [
  { emoji: '😐', label: 'ดูเป็นธรรมชาติ',      color: '#34D399' },
  { emoji: '😰', label: 'ตรวจพบความตึงเครียด', color: '#FBBF24' },
  { emoji: '👁️', label: 'สบตาดี',              color: '#60A5FA' },
]

const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)

export default function Practice() {
  const navigate  = useNavigate()
  const videoRef  = useRef(null)
  const streamRef = useRef(null)
  const recRef    = useRef(null)
  const mockRef   = useRef(null)
  const baseRef   = useRef('')   // text in textarea before mic was pressed

  const [scenario,  setScenario]  = useState('stress')
  const [qIndex,    setQIndex]    = useState(0)
  const [answer,    setAnswer]    = useState('')
  const [listening, setListening] = useState(false)
  const [freeze,    setFreeze]    = useState(false)
  const [facialIdx, setFacialIdx] = useState(0)
  const [camError,  setCamError]  = useState(false)
  const [elapsed,   setElapsed]   = useState(0)

  const questionList = questions[scenario]
  const facial       = facials[facialIdx % 3]

  // Camera
  useEffect(() => {
    if (!navigator.mediaDevices?.getUserMedia) { setCamError(true); return }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then(s => { streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s })
      .catch(() => setCamError(true))
    return () => streamRef.current?.getTracks().forEach(t => t.stop())
  }, [])

  // Facial cycle
  useEffect(() => {
    const t = setInterval(() => setFacialIdx(i => i + 1), 3000)
    return () => clearInterval(t)
  }, [])

  // REC timer
  useEffect(() => {
    const t = setInterval(() => setElapsed(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  // F key
  useEffect(() => {
    const handler = e => {
      if (e.target?.tagName === 'TEXTAREA' || e.target?.tagName === 'INPUT') return
      if (e.key === 'f' || e.key === 'F') { e.preventDefault(); setFreeze(f => !f) }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Cleanup on unmount
  useEffect(() => () => { stopListening() }, [])

  const stopListening = useCallback(() => {
    if (recRef.current)  { try { recRef.current.stop() } catch {} recRef.current = null }
    if (mockRef.current) { clearInterval(mockRef.current); mockRef.current = null }
    setListening(false)
  }, [])

  const startMock = useCallback((base) => {
    const full  = (mockAnswers[scenario] || mockAnswers.stress)[qIndex] || ''
    const words = full.split(' ')
    let i = 0
    setListening(true)
    mockRef.current = setInterval(() => {
      i++
      setAnswer(base + words.slice(0, i).join(' '))
      if (i >= words.length) {
        clearInterval(mockRef.current)
        mockRef.current = null
        setListening(false)
      }
    }, 150)
  }, [scenario, qIndex])

  const toggleMic = useCallback(() => {
    if (listening) { stopListening(); return }

    const base = answer.trim() ? answer.trim() + ' ' : ''
    baseRef.current = base

    if (!SR) { startMock(base); return }

    let rec
    try { rec = new SR() } catch { startMock(base); return }

    rec.lang = 'th-TH'
    rec.continuous = true
    rec.interimResults = true
    let gotSpeech = false

    rec.onresult = e => {
      gotSpeech = true
      let txt = ''
      for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript
      setAnswer(baseRef.current + txt)
    }

    rec.onerror = e => {
      if (!gotSpeech && ['not-allowed','service-not-allowed','audio-capture'].includes(e.error)) {
        recRef.current = null
        startMock(base)
        return
      }
      stopListening()
    }

    rec.onend = () => { if (!mockRef.current) setListening(false) }

    try {
      rec.start()
      recRef.current = rec
      setListening(true)
    } catch { startMock(base) }
  }, [listening, answer, stopListening, startMock])

  const handleScenario = id => { stopListening(); setScenario(id); setQIndex(0); setAnswer('') }

  const handleSubmit = () => {
    stopListening()
    setAnswer('')
    if (qIndex >= questionList.length - 1) navigate('/feedback')
    else setQIndex(i => i + 1)
  }

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')

  return (
    <div style={{ maxWidth: 880, margin: '0 auto' }}>
      {freeze && <FreezeOverlay onDismiss={() => setFreeze(false)} />}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20, gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: '#0F1F3D' }}>ห้องฝึกซ้อม</h1>
          <p style={{ margin: '6px 0 0', color: '#5A6B85', fontSize: 14 }}>
            จำลองสถานการณ์สัมภาษณ์จริง · วิเคราะห์สีหน้าและน้ำเสียงแบบเรียลไทม์
          </p>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#0F1F3D', color: '#fff', padding: '8px 13px', borderRadius: 10,
          fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
        }}>
          <span style={{ background: '#22355A', border: '1px solid #3B5582', borderRadius: 6, padding: '2px 7px', fontWeight: 700, fontFamily: 'Inter' }}>F</span>
          กดเพื่อ Freeze &amp; หายใจ
        </div>
      </div>

      {/* Scenario tabs */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        {scenarioDefs.map(sc => (
          <button key={sc.id} onClick={() => handleScenario(sc.id)} style={{
            padding: '10px 20px', borderRadius: 11, fontSize: 14, fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer', transition: 'all .15s',
            ...(scenario === sc.id
              ? { background: '#1A2A44', color: '#fff', border: '1px solid #1A2A44', boxShadow: '0 3px 10px rgba(26,42,68,.22)' }
              : { background: '#fff', color: '#5A6B85', border: '1px solid #E2E7F0' }),
          }}>
            {sc.label}
          </button>
        ))}
      </div>

      {/* Question card */}
      <div style={{
        background: 'linear-gradient(135deg,#1B2F54,#0F1F3D)',
        borderRadius: 16, padding: '20px 22px', color: '#fff',
        marginBottom: 16, display: 'flex', gap: 14, alignItems: 'flex-start',
        boxShadow: '0 6px 20px rgba(15,31,61,.18)',
      }}>
        <div style={{ width: 40, height: 40, flexShrink: 0, borderRadius: 10, background: 'rgba(59,111,224,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🤖</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <div style={{ fontSize: 12, color: '#9DB1D6', fontWeight: 600, letterSpacing: '.3px' }}>AI INTERVIEWER ถามว่า</div>
            <div style={{ fontSize: 12, color: '#9DB1D6' }}>คำถาม {qIndex + 1} / 3</div>
          </div>
          <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.5 }}>{questionList[qIndex]}</div>
        </div>
      </div>

      {/* Camera */}
      <div style={{ position: 'relative', background: '#0B1220', borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} />
        {camError && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#7E92B5', background: '#0B1220' }}>
            <div style={{ fontSize: 38 }}>📷</div>
            <div style={{ fontSize: 14 }}>อนุญาตการใช้กล้องเพื่อดูฟีดสดของคุณ</div>
          </div>
        )}
        {/* REC badge */}
        <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', alignItems: 'center', gap: 7, background: 'rgba(11,18,32,.6)', backdropFilter: 'blur(6px)', padding: '6px 11px', borderRadius: 20 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444', animation: 'recBlink 1.4s infinite', display: 'inline-block' }} />
          <span style={{ fontSize: 11, color: '#fff', fontWeight: 600, letterSpacing: '.5px' }}>REC · {mm}:{ss}</span>
        </div>
        {/* Facial overlay */}
        <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(11,18,32,.72)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 13, padding: '11px 15px' }}>
          <span style={{ fontSize: 24 }}>{facial.emoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: facial.color }}>{facial.label}</div>
            <div style={{ fontSize: 11, color: '#8FA0BC' }}>วิเคราะห์การแสดงสีหน้าแบบเรียลไทม์</div>
          </div>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: facial.color, display: 'inline-block' }} />
        </div>
      </div>

      {/* Answer area */}
      <div style={{ marginTop: 18 }}>
        <textarea
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          placeholder="พิมพ์คำตอบของคุณที่นี่... หรือพูดออกเสียงเพื่อฝึกจริง"
          style={{
            width: '100%', minHeight: 92,
            border: `1px solid ${listening ? '#3B6FE0' : '#E2E7F0'}`,
            borderRadius: 12, padding: 14, fontSize: 14,
            fontFamily: 'inherit', lineHeight: 1.6, resize: 'vertical',
            color: '#0F1F3D', background: '#fff', transition: 'border-color .2s',
          }}
        />

        {/* Button row: mic (left) + submit (right) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 12 }}>
          {/* Mic button */}
          <button
            onClick={toggleMic}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 9,
              borderRadius: 11, padding: '11px 18px', fontSize: 14, fontWeight: 600,
              fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all .15s',
              ...(listening
                ? { background: '#EF4444', color: '#fff', border: '1px solid #EF4444', animation: 'micPulse 1.5s infinite' }
                : { background: '#fff', color: '#1A2A44', border: '1px solid #D7DEE9' }),
            }}
          >
            {listening ? (
              /* Animated waveform bars */
              <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 14 }}>
                {[0, 0.15, 0.3, 0.45].map((delay, i) => (
                  <span key={i} style={{
                    width: 3, height: 14, background: '#fff', borderRadius: 2,
                    animation: `barWave .9s ease-in-out ${delay}s infinite`,
                  }} />
                ))}
              </span>
            ) : (
              <span style={{ fontSize: 16 }}>🎤</span>
            )}
            <span>{listening ? 'กำลังฟัง... แตะเพื่อหยุด' : 'พูดคำตอบ'}</span>
          </button>

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            style={{
              background: '#1A2A44', color: '#fff', border: 'none', borderRadius: 11,
              padding: '12px 24px', fontSize: 15, fontWeight: 600,
              fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
              boxShadow: '0 4px 14px rgba(26,42,68,.28)',
            }}
          >
            {qIndex >= questionList.length - 1 ? 'ส่งคำตอบ & ดูผล →' : 'ส่งคำตอบ'}
          </button>
        </div>

        <div style={{ fontSize: 12, color: '#8C9AB2', marginTop: 9 }}>
          💡 รู้สึกกดดัน? กด <b style={{ fontFamily: 'Inter', color: '#5A6B85' }}>F</b> เพื่อหยุดพักหายใจ · ระบบจะถอดเสียงพูดของคุณเป็นข้อความอัตโนมัติ
        </div>
      </div>
    </div>
  )
}
