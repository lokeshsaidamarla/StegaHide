import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LuDownload, LuArrowLeft, LuShieldCheck } from 'react-icons/lu'

function DownloadImage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-5">

      {/* Title */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-semibold text-lg" style={{ color: '#1e1b4b' }}>Message encoded!</h2>
          <p className="text-sm mt-0.5" style={{ color: '#9ca3af' }}>Your secret is now hidden inside the image</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl flex-shrink-0"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
          <LuShieldCheck size={13} color="#10b981" />
          <span className="text-xs font-semibold" style={{ color: '#059669' }}>Encoded</span>
        </div>
      </div>

      {/* Image preview */}
      <div className="relative rounded-2xl overflow-hidden flex items-center justify-center"
        style={{ minHeight: '240px', background: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.65)' }}>
        <img
          src="/api/getImage"
          className="max-w-full object-contain rounded-xl"
          style={{ maxHeight: '280px' }}
          alt="Encoded image"
        />
        <div className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{ background: 'linear-gradient(to top, rgba(99,102,241,0.06), transparent)' }} />
      </div>

      {/* Info box */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.35)', border: '1px solid rgba(255,255,255,0.6)' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1l2.5 3.5H4.5L7 1z" fill="#6366f1" opacity=".8" />
            <path d="M4.5 4.5L7 13l2.5-8.5H4.5z" fill="#8b5cf6" opacity=".7" />
          </svg>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: '#6b7280' }}>
          This image looks identical to the original — the hidden message is encoded in the least-significant bits of each pixel.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-2.5">
        <a
          href="/api/getImage"
          download
          className="w-full py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.9), rgba(139,92,246,0.9))', boxShadow: '0 4px 20px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.2)' }}
        >
          <LuDownload size={15} />
          Download Image
        </a>

        <button
          onClick={() => navigate('/')}
          className="w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
          style={{ background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.65)', color: '#9ca3af', backdropFilter: 'blur(8px)' }}
        >
          <LuArrowLeft size={14} />
          Hide another message
        </button>
      </div>
    </div>
  )
}

export default DownloadImage