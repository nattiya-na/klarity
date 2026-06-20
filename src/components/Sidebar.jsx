import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'แดชบอร์ด',    path: '/',         icon: '🏠' },
  { label: 'ห้องฝึกซ้อม', path: '/practice',  icon: '🎤' },
  { label: 'ผลการฝึกซ้อม', path: '/feedback', icon: '📊' },
]

export default function Sidebar() {
  return (
    <aside style={{ width: 244, background: '#0F1F3D' }} className="flex-none flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-8">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xl text-white shrink-0"
          style={{ background: '#3B6FE0', boxShadow: '0 4px 12px rgba(59,111,224,.4)' }}
        >
          K
        </div>
        <div>
          <div className="text-xl font-bold text-white tracking-tight leading-none">Klarity</div>
          <div className="text-[11px] mt-0.5 tracking-widest" style={{ color: '#6E82A6' }}>
            กล้า · ชัด · มั่นใจ
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(({ label, path, icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer text-[15px] font-medium transition-colors ${
                isActive ? 'text-white' : 'text-[#9FB0CC] hover:text-white'
              }`
            }
            style={({ isActive }) => isActive ? { background: '#1E3258' } : {}}
          >
            <span className="text-[17px] w-5 text-center">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Next session card */}
      <div className="mt-auto mx-4 mb-5 rounded-2xl p-4" style={{ background: '#16284A' }}>
        <div className="text-[11px] uppercase tracking-widest mb-2" style={{ color: '#7E92B5' }}>
          เซสชันถัดไป
        </div>
        <div className="text-sm font-semibold text-white">สัมภาษณ์งานจริง</div>
        <div className="text-xs mt-1" style={{ color: '#6E82A6' }}>อีก 3 วัน · เตรียมพร้อม 85%</div>
        <div className="h-1.5 rounded-full mt-3 overflow-hidden" style={{ background: '#0F1F3D' }}>
          <div className="h-full rounded-full" style={{ width: '85%', background: '#3B6FE0' }} />
        </div>
      </div>
    </aside>
  )
}
