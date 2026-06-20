export default function FeedbackCard({ type, text }) {
  const isStrength = type === 'strength'

  return (
    <div
      className={`rounded-xl p-4 border-l-4 ${
        isStrength
          ? 'bg-success-bg border-success'
          : 'bg-warning-bg border-warning'
      }`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-base">{isStrength ? '🌟' : '💡'}</span>
        <span className={`text-sm font-bold ${isStrength ? 'text-success' : 'text-warning'}`}>
          {isStrength ? 'จุดแข็ง' : 'เคล็ดลับพัฒนา'}
        </span>
      </div>
      <p className="text-navy text-sm leading-relaxed">
        {type === 'improvement' ? (
          <>
            ลองใช้{' '}
            <span className="inline-flex items-center bg-navy text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              Pause &amp; Breathe
            </span>{' '}
            ก่อนตอบ จะช่วยลดคำว่า "อ่อ... อ่า..." ได้มาก
          </>
        ) : (
          text
        )}
      </p>
    </div>
  )
}
