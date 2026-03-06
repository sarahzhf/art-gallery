import { useEffect, useState } from 'react'
import { Painting } from '../data/paintings'

interface InfoPanelProps {
  painting: Painting | null
  onClose: () => void
}

export function InfoPanel({ painting, onClose }: InfoPanelProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (painting) {
      setTimeout(() => setVisible(true), 10)
    } else {
      setVisible(false)
    }
  }, [painting])

  if (!painting && !visible) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 40,
        left: '50%',
        transform: `translateX(-50%) translateY(${visible && painting ? 0 : 40}px)`,
        opacity: visible && painting ? 1 : 0,
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        background: 'linear-gradient(135deg, rgba(10,8,0,0.95) 0%, rgba(20,16,5,0.95) 100%)',
        border: '1px solid rgba(200,168,75,0.4)',
        borderRadius: 2,
        padding: '24px 36px',
        maxWidth: 520,
        width: '90vw',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 0 60px rgba(200,168,75,0.15), 0 20px 40px rgba(0,0,0,0.6)',
        zIndex: 100,
        pointerEvents: painting ? 'all' : 'none',
      }}
    >
      {/* Gold top border */}
      <div style={{
        position: 'absolute', top: 0, left: 24, right: 24, height: 1,
        background: 'linear-gradient(90deg, transparent, #c8a84b, transparent)'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 11,
            letterSpacing: '0.3em',
            color: '#c8a84b',
            textTransform: 'uppercase',
            marginBottom: 6
          }}>
            Chef-d'œuvre
          </div>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 26,
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#f0e8d0',
            margin: 0,
            lineHeight: 1.2,
          }}>
            {painting?.title}
          </h2>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: '1px solid rgba(200,168,75,0.3)',
            color: '#c8a84b',
            width: 28, height: 28,
            borderRadius: 1,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
            flexShrink: 0,
            marginLeft: 16,
          }}
        >
          ×
        </button>
      </div>

      <div style={{
        display: 'flex', gap: 8, marginTop: 8, marginBottom: 12, alignItems: 'center'
      }}>
        <span style={{
          fontFamily: 'Cinzel, serif',
          fontSize: 12,
          color: '#a08040',
          fontWeight: 400,
        }}>
          {painting?.artist}
        </span>
        <div style={{ width: 1, height: 12, background: '#c8a84b40' }} />
        <span style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 13,
          color: '#807050',
        }}>
          {painting?.year}
        </span>
        <div style={{ width: 1, height: 12, background: '#c8a84b40' }} />
        {/* Color palette */}
        <div style={{ display: 'flex', gap: 3 }}>
          {painting?.colors.slice(0, 5).map((c, i) => (
            <div key={i} style={{
              width: 10, height: 10,
              borderRadius: '50%',
              background: c,
              border: '1px solid rgba(200,168,75,0.3)',
            }} />
          ))}
        </div>
      </div>

      <p style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: 15,
        lineHeight: 1.7,
        color: '#c0b090',
        margin: 0,
        fontStyle: 'italic',
      }}>
        {painting?.description}
      </p>

      {/* Bottom gold line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 24, right: 24, height: 1,
        background: 'linear-gradient(90deg, transparent, #c8a84b, transparent)'
      }} />
    </div>
  )
}

export function Controls() {
  return (
    <div style={{
      position: 'fixed',
      top: 24,
      right: 24,
      background: 'rgba(10,8,0,0.7)',
      border: '1px solid rgba(200,168,75,0.25)',
      borderRadius: 2,
      padding: '12px 16px',
      backdropFilter: 'blur(10px)',
      zIndex: 50,
    }}>
      <div style={{ fontFamily: 'Cinzel, serif', fontSize: 9, letterSpacing: '0.25em', color: '#c8a84b', marginBottom: 8, textTransform: 'uppercase' }}>
        Navigation
      </div>
      {[
        ['Z / ↑', 'Avancer'],
        ['S / ↓', 'Reculer'],
        ['Q / ←', 'Gauche'],
        ['D / →', 'Droite'],
        ['Clic', 'Sélectionner'],
        ['Souris', 'Regarder'],
      ].map(([key, action]) => (
        <div key={key} style={{ display: 'flex', gap: 12, marginBottom: 4 }}>
          <kbd style={{
            fontFamily: 'Cinzel, serif', fontSize: 9,
            color: '#c8a84b', minWidth: 50,
          }}>{key}</kbd>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 11, color: '#807050' }}>
            {action}
          </span>
        </div>
      ))}
    </div>
  )
}

export function GalleryTitle() {
  return (
    <div style={{
      position: 'fixed',
      top: 24,
      left: 24,
      zIndex: 50,
      pointerEvents: 'none',
    }}>
      <div style={{
        fontFamily: 'Cinzel, serif',
        fontSize: 9,
        letterSpacing: '0.4em',
        color: '#c8a84b',
        textTransform: 'uppercase',
        marginBottom: 4,
      }}>
        Galerie Virtuelle
      </div>
      <div style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: 24,
        fontWeight: 300,
        fontStyle: 'italic',
        color: '#f0e8d0',
        lineHeight: 1,
      }}>
        Or Blanc
      </div>
      <div style={{
        width: 40, height: 1,
        background: 'linear-gradient(90deg, #c8a84b, transparent)',
        marginTop: 6,
      }} />
    </div>
  )
}
