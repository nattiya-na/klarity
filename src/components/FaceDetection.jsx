import { useState, useEffect } from 'react'

const STATES = [
  { label: 'มั่นใจ', labelEn: 'Confident', emoji: '😊', color: 'text-success', bg: 'bg-success-bg', bar: 'bg-success', value: 78 },
  { label: 'กังวล', labelEn: 'Nervous', emoji: '😰', color: 'text-red-500', bg: 'bg-red-50', bar: 'bg-red-400', value: 62 },
  { label: 'กำลังคิด', labelEn: 'Thinking', emoji: '🤔', color: 'text-warning', bg: 'bg-warning-bg', bar: 'bg-warning', value: 45 },
  { label: 'มั่นใจ', labelEn: 'Confident', emoji: '😊', color: 'text-success', bg: 'bg-success-bg', bar: 'bg-success', value: 85 },
]

const METRICS = [
  { label: 'Eye Contact', key: 'eye' },
  { label: 'Head Pose', key: 'head' },
  { label: 'Micro-expression', key: 'micro' },
]

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default function FaceDetection({ active }) {
  const [stateIndex, setStateIndex] = useState(0)
  const [tick, setTick] = useState(0)
  const [metrics, setMetrics] = useState({ eye: 82, head: 76, micro: 91 })

  useEffect(() => {
    if (!active) return
    const interval = setInterval(() => {
      setTick((t) => t + 1)
      setMetrics({
        eye: randomBetween(65, 95),
        head: randomBetween(60, 90),
        micro: randomBetween(70, 98),
      })
    }, 1800)
    return () => clearInterval(interval)
  }, [active])

  useEffect(() => {
    if (!active) return
    const cycle = setInterval(() => {
      setStateIndex((i) => (i + 1) % STATES.length)
    }, 4000)
    return () => clearInterval(cycle)
  }, [active])

  const state = STATES[stateIndex]

  return (
    <div className="bg-card rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      {/* Camera feed */}
      <div className="relative bg-navy aspect-video flex items-center justify-center">
        {/* LIVE badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          LIVE
        </div>

        {/* Tick counter (simulates frame change) */}
        <div className="absolute top-3 right-3 text-white/60 text-[10px] font-mono">
          {String(tick * 18 % 100).padStart(2, '0')}fps
        </div>

        {/* Silhouette person */}
        <div className="flex flex-col items-center gap-0">
          {/* Head */}
          <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
            <span className="text-2xl">{state.emoji}</span>
          </div>
          {/* Body */}
          <div className="w-20 h-12 rounded-t-3xl bg-white/10 border-2 border-b-0 border-white/20 mt-1" />
        </div>

        {/* Detection bounding box */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="border-2 border-accent-blue/70 rounded-lg transition-all duration-500"
            style={{ width: 90, height: 110, marginTop: -10 }}
          >
            <div className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-accent-blue rounded-tl" />
            <div className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-accent-blue rounded-tr" />
            <div className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-accent-blue rounded-bl" />
            <div className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-accent-blue rounded-br" />
          </div>
        </div>

        {/* Expression label overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${state.bg} ${state.color}`}>
            {state.label} ({state.labelEn})
          </div>
        </div>
      </div>

      {/* Detection panel */}
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-navy uppercase tracking-wider">AI Expression Analysis</span>
          <span className={`text-xs font-bold ${state.color}`}>{state.value}% Confidence</span>
        </div>

        {/* Confidence bar */}
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className={`${state.bar} h-2 rounded-full transition-all duration-700`}
            style={{ width: `${state.value}%` }}
          />
        </div>

        {/* Metric rows */}
        <div className="flex flex-col gap-2 mt-1">
          {METRICS.map(({ label, key }) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-xs text-muted">{label}</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-100 rounded-full h-1">
                  <div
                    className="bg-accent-blue h-1 rounded-full transition-all duration-700"
                    style={{ width: `${metrics[key]}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-navy w-6 text-right">{metrics[key]}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-muted text-center mt-1">
          จำลองเท่านั้น — ระบบจริงใช้ AI วิเคราะห์ใบหน้าแบบ real-time
        </p>
      </div>
    </div>
  )
}
