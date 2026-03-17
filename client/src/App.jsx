import { NavLink, Outlet, useLocation } from 'react-router-dom'

function App() {
  const location = useLocation()
  const isDownload = location.pathname === '/download'

  return (
    <div
      className="w-screen min-h-screen relative flex items-center justify-center p-4 sm:p-8 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 30%, #fce7f3 60%, #ede9fe 100%)' }}
    >
      {/* Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, #c7d2fe, transparent 70%)', filter: 'blur(60px)', opacity: 0.7 }} />
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, #fbcfe8, transparent 70%)', filter: 'blur(80px)', opacity: 0.55 }} />
        <div className="absolute bottom-[-10%] left-[30%] w-[450px] h-[450px] rounded-full"
          style={{ background: 'radial-gradient(circle, #a5b4fc, transparent 70%)', filter: 'blur(90px)', opacity: 0.45 }} />
      </div>

      <div className="relative z-10 w-full" style={{ maxWidth: '860px' }}>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-6 justify-center">
          
          <span className="font-semibold text-base tracking-tight" style={{ color: '#1e1b4b' }}>StegaHide</span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#6366f1' }}>
            beta
          </span>
        </div>

        {/* Tab switcher */}
        {!isDownload && (
          <div className="flex gap-1.5 mb-5 p-1.5 rounded-2xl mx-auto"
            style={{ maxWidth: '320px', background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.6)' }}>
            <NavLink to="/" end
              style={({ isActive }) => ({
                flex: 1, textAlign: 'center', padding: '8px 16px', borderRadius: '12px',
                fontSize: '13px', fontWeight: 500, transition: 'all .2s', textDecoration: 'none',
                ...(isActive
                  ? { background: 'rgba(255,255,255,0.85)', color: '#3730a3', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }
                  : { color: '#9ca3af' })
              })}
            >
              Hide message
            </NavLink>
            <NavLink to="/decode"
              style={({ isActive }) => ({
                flex: 1, textAlign: 'center', padding: '8px 16px', borderRadius: '12px',
                fontSize: '13px', fontWeight: 500, transition: 'all .2s', textDecoration: 'none',
                ...(isActive
                  ? { background: 'rgba(255,255,255,0.85)', color: '#3730a3', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }
                  : { color: '#9ca3af' })
              })}
            >
              Decode message
            </NavLink>
          </div>
        )}

        {/* Main glass card */}
        <div className="rounded-3xl p-5 sm:p-8"
          style={{
            background: 'rgba(255,255,255,0.38)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.65)',
            boxShadow: '0 8px 32px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,0.8)'
          }}>
          <Outlet />
        </div>

        {/* Trust badges */}
        {!isDownload && (
          <div className="flex justify-center gap-2 sm:gap-4 flex-wrap mt-5">
            {['No server uploads', '100% private', 'Open source', 'End-to-end secure'].map((label) => (
              <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                style={{ background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.7)', color: '#6b7280' }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="#6366f1" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {label}
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-xs mt-4" style={{ color: 'rgba(99,102,241,0.5)' }}>
          Messages encoded in pixel LSB channels · nothing leaves your device
        </p>
      </div>
    </div>
  )
}

export default App