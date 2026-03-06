import { useState, useCallback, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Fog } from '@react-three/drei'
import { GalleryEnvironment } from './components/GalleryEnvironment'
import { PaintingMesh } from './components/PaintingMesh'
import { CameraController, GalleryLighting } from './components/Scene'
import { InfoPanel, Controls, GalleryTitle } from './components/UI'
import { PAINTINGS, Painting } from './data/paintings'
import * as THREE from 'three'

// Arrange paintings along the walls
function getPaintingLayout(): Array<{
  painting: Painting
  position: [number, number, number]
  rotation: [number, number, number]
}> {
  const layout: Array<{
    painting: Painting
    position: [number, number, number]
    rotation: [number, number, number]
  }> = []

  const W = 24
  const D = 40
  const H = 6
  const wallY = 0.4 // slight offset upward

  // Left wall paintings (rotation Y = +PI/2 to face inward)
  const leftPaintings = PAINTINGS.slice(0, 3)
  leftPaintings.forEach((p, i) => {
    layout.push({
      painting: p,
      position: [-W / 2 + 0.12, wallY, -12 + i * 12],
      rotation: [0, Math.PI / 2, 0],
    })
  })

  // Right wall paintings (rotation Y = -PI/2)
  const rightPaintings = PAINTINGS.slice(3, 6)
  rightPaintings.forEach((p, i) => {
    layout.push({
      painting: p,
      position: [W / 2 - 0.12, wallY, -12 + i * 12],
      rotation: [0, -Math.PI / 2, 0],
    })
  })

  // Back wall paintings (facing viewer coming from front)
  const backPaintings = PAINTINGS.slice(6, 8)
  backPaintings.forEach((p, i) => {
    layout.push({
      painting: p,
      position: [-3 + i * 6, wallY, -D / 2 + 0.12],
      rotation: [0, 0, 0],
    })
  })

  return layout
}

export default function App() {
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null)
  const [isPointerLocked, setIsPointerLocked] = useState(false)
  const [started, setStarted] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)

  const layout = getPaintingLayout()

  const handleSelect = useCallback((painting: Painting | null) => {
    setSelectedPainting(painting)
  }, [])

  useEffect(() => {
    const onLockChange = () => {
      setIsPointerLocked(document.pointerLockElement !== null)
    }
    document.addEventListener('pointerlockchange', onLockChange)
    return () => document.removeEventListener('pointerlockchange', onLockChange)
  }, [])

  const handleCanvasClick = useCallback(() => {
    if (started && !isPointerLocked) {
      canvasRef.current?.requestPointerLock()
    }
  }, [started, isPointerLocked])

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#0a0800' }}>

      {/* Intro screen */}
      {!started && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, #1a1400 0%, #0a0800 70%)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          zIndex: 200,
        }}>
          <div style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 11,
            letterSpacing: '0.6em',
            color: '#c8a84b',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            Galerie Virtuelle
          </div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 64,
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#f0e8d0',
            margin: 0,
            lineHeight: 1,
            textAlign: 'center',
          }}>
            Or Blanc
          </h1>
          <div style={{
            width: 80, height: 1,
            background: 'linear-gradient(90deg, transparent, #c8a84b, transparent)',
            margin: '24px auto',
          }} />
          <p style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 16,
            color: '#907850',
            textAlign: 'center',
            maxWidth: 360,
            lineHeight: 1.8,
            fontStyle: 'italic',
            marginBottom: 48,
          }}>
            Une collection des plus grands chefs-d'œuvre de l'histoire de l'art,
            dans un espace architectural d'or et de lumière.
          </p>
          <button
            onClick={() => setStarted(true)}
            style={{
              background: 'transparent',
              border: '1px solid #c8a84b',
              color: '#c8a84b',
              fontFamily: 'Cinzel, serif',
              fontSize: 11,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              padding: '14px 40px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              outline: 'none',
            }}
            onMouseEnter={e => {
              (e.target as HTMLButtonElement).style.background = 'rgba(200,168,75,0.1)'
              ;(e.target as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(200,168,75,0.2)'
            }}
            onMouseLeave={e => {
              (e.target as HTMLButtonElement).style.background = 'transparent'
              ;(e.target as HTMLButtonElement).style.boxShadow = 'none'
            }}
          >
            Entrer dans la Galerie
          </button>
        </div>
      )}

      {started && (
        <>
          <GalleryTitle />
          <Controls />
          <InfoPanel painting={selectedPainting} onClose={() => setSelectedPainting(null)} />

          {/* Crosshair */}
          {isPointerLocked && (
            <div style={{
              position: 'fixed', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 12, height: 12, zIndex: 50,
              pointerEvents: 'none',
            }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(200,168,75,0.6)', transform: 'translateY(-50%)' }} />
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(200,168,75,0.6)', transform: 'translateX(-50%)' }} />
            </div>
          )}

          {!isPointerLocked && (
            <div
              onClick={handleCanvasClick}
              style={{
                position: 'fixed', bottom: 130, left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: 'Cinzel, serif', fontSize: 9,
                letterSpacing: '0.3em', color: '#c8a84b80',
                textTransform: 'uppercase', pointerEvents: 'none',
                zIndex: 50,
              }}
            >
              Cliquez pour naviguer librement
            </div>
          )}
        </>
      )}

      <div ref={canvasRef} style={{ width: '100%', height: '100%' }} onClick={handleCanvasClick}>
        {started && (
          <Canvas
            camera={{ position: [0, 0.2, 14], fov: 70, near: 0.1, far: 100 }}
            shadows
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.8 }}
          >
            <color attach="background" args={['#0a0800']} />
            <fog attach="fog" args={['#0a0800', 35, 60]} />

            <GalleryLighting />

            {/* Environment for PBR reflections */}
            <Environment preset="studio" />

            <GalleryEnvironment />

            {layout.map(({ painting, position, rotation }) => (
              <PaintingMesh
                key={painting.id}
                painting={painting}
                position={position}
                rotation={rotation}
                onSelect={handleSelect}
                isSelected={selectedPainting?.id === painting.id}
              />
            ))}

            <CameraController isPointerLocked={isPointerLocked} />
          </Canvas>
        )}
      </div>
    </div>
  )
}
