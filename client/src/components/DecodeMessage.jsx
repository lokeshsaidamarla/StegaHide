import React, { useState } from 'react'
import Spinner from './Spinner'
import { LuUpload, LuX, LuScanLine, LuCopy, LuCheck } from 'react-icons/lu'

function DecodeMessage() {
  const [message, setMessage] = useState('')
  const [file, setFile] = useState()
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [preAvailable, setPreAvailable] = useState(false)
  const [copied, setCopied] = useState(false)

  function containsInvalidCharacters(str) {
    const validPattern = /^[a-zA-Z\s.,!?\-]*$/
    return !validPattern.test(str)
  }

  function handleCopy() {
    navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      {/* Responsive grid: 1 col on mobile, 2 col on sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col gap-4">

          <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6ee7b7' }}>
            Encoded image
          </p>

          {/* Upload zone */}
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', minHeight: '180px', border: '1.5px dashed rgba(16,185,129,0.3)', background: 'rgba(255,255,255,0.3)' }}>
            {preAvailable ? (
              <>
                <img src={url} style={{ width: '100%', maxHeight: '220px', objectFit: 'contain', display: 'block', borderRadius: '14px' }} alt="preview" />
                <button
                  onClick={() => { setPreAvailable(false); setFile(null); setUrl(''); setError(''); setMessage('') }}
                  style={{ position: 'absolute', top: '10px', right: '10px', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280' }}
                >
                  <LuX size={12} />
                </button>
                <div style={{ position: 'absolute', bottom: '10px', left: '10px', display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.9)' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981' }} />
                  <span style={{ fontSize: '11px', color: '#6b7280', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file?.name}</span>
                </div>
              </>
            ) : (
              <>
                <input type="file" id="choose-decode" accept="image/*" hidden
                  onChange={(e) => { setFile(e.target.files[0]); setUrl(URL.createObjectURL(e.target.files[0])); setPreAvailable(true); setError(''); setMessage('') }}
                />
                <label htmlFor="choose-decode" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.95)', boxShadow: '0 4px 14px rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                    <LuUpload size={20} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#374151' }}>Drop encoded image here</p>
                    <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '3px' }}>Any StegaHide-encoded image</p>
                  </div>
                </label>
              </>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 12px', borderRadius: '10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />
              <p style={{ fontSize: '12px', color: '#dc2626' }}>{error}</p>
            </div>
          )}

          {/* Decoded message */}
          <div>
            <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6ee7b7', marginBottom: '6px' }}>Decoded message</p>
            {message ? (
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', padding: '12px 14px', borderRadius: '12px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
                <div>
                  <p style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: '#059669', marginBottom: '5px' }}>Message revealed</p>
                  <p style={{ fontSize: '13px', color: '#065f46', fontWeight: 500, lineHeight: 1.5 }}>{message}</p>
                </div>
                <button
                  onClick={handleCopy}
                  style={{ flexShrink: 0, width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#10b981' }}
                >
                  {copied ? <LuCheck size={13} /> : <LuCopy size={13} />}
                </button>
              </div>
            ) : (
              <div style={{ width: '100%', padding: '11px 14px', borderRadius: '12px', fontSize: '13px', background: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.7)', color: '#d1d5db', fontFamily: 'inherit' }}>
                Message will appear here after decoding...
              </div>
            )}
          </div>

          {/* Button */}
          <button
            onClick={() => {
              if (loading) return
              setLoading(true)
              if (!file) { setError('Please upload an image first'); setLoading(false); return }
              const formData = new FormData()
              formData.append('file', file)
              fetch('/api/decode', { method: 'POST', body: formData })
                .then((res) => { if (res.status >= 200 && res.status < 300) return res.json(); else throw new Error() })
                .then((res) => {
                  if (containsInvalidCharacters(res.hidden) || res.hidden === '') { setError('No hidden message found in this image'); setPreAvailable(false); setLoading(false); return }
                  setMessage(res.hidden); setLoading(false)
                })
                .catch(() => { setError('Something went wrong. Please try again.'); setLoading(false) })
            }}
            disabled={loading}
            style={{
              width: '100%', padding: '13px', borderRadius: '14px', fontSize: '14px', fontWeight: 600, fontFamily: 'inherit',
              color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.65 : 1,
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 4px 20px rgba(16,185,129,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            }}
          >
            {loading ? <Spinner /> : <><LuScanLine size={15} />Decode Message</>}
          </button>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex flex-col gap-4">

          {/* Decode process */}
          <div style={{ borderRadius: '16px', padding: '18px 20px', background: 'rgba(255,255,255,0.42)', border: '1px solid rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)' }}>
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#1e1b4b', marginBottom: '12px' }}>Decode process</p>
            {[
              { symbol: '□', bg: 'rgba(16,185,129,0.1)', color: '#10b981', text: 'Upload the image that contains a hidden message' },
              { symbol: '⇄', bg: 'rgba(16,185,129,0.1)', color: '#10b981', text: 'Pixel LSB channels are scanned for encoded data' },
              { symbol: '✓', bg: 'rgba(16,185,129,0.1)', color: '#10b981', text: 'Hidden message is extracted and shown to you' },
            ].map((item, i, arr) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', paddingTop: i === 0 ? 0 : '10px', paddingBottom: i < arr.length - 1 ? '10px' : 0, borderBottom: i < arr.length - 1 ? '1px solid rgba(16,185,129,0.08)' : 'none' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '13px', fontWeight: 700, color: item.color }}>
                  {item.symbol}
                </div>
                <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.55, paddingTop: '4px' }}>{item.text}</p>
              </div>
            ))}
          </div>

          {/* Tip */}
          <div style={{ borderRadius: '16px', padding: '18px 20px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', backdropFilter: 'blur(12px)' }}>
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#059669', marginBottom: '6px' }}>Only works with StegaHide images</p>
            <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.65 }}>This tool can only decode images encoded using StegaHide. Regular images will return no message.</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DecodeMessage