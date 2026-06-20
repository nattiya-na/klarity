export default function StatCard({ label, value, badge, badgeColor = 'blue', icon }) {
  const badgeStyles = {
    green: 'bg-success-bg text-success',
    blue: 'bg-blue-50 text-accent-blue',
  }

  return (
    <div className="bg-card rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-muted uppercase tracking-wider">{label}</span>
        {icon && (
          <div className="w-9 h-9 rounded-full flex items-center justify-center bg-blue-50 text-accent-blue text-base">
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-[2.6rem] font-bold text-navy leading-none">{value}</span>
      </div>
      {badge && (
        <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${badgeStyles[badgeColor]}`}>
          {badge}
        </span>
      )}
    </div>
  )
}
