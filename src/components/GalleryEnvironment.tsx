import { useMemo } from 'react'
import * as THREE from 'three'

function MarbleTexture(color1: string, color2: string): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = color1
  ctx.fillRect(0, 0, 512, 512)

  // Marble veins
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    ctx.strokeStyle = color2
    ctx.lineWidth = Math.random() * 3 + 0.5
    ctx.globalAlpha = Math.random() * 0.5 + 0.1
    ctx.beginPath()
    ctx.moveTo(x, y)
    let cx = x, cy = y
    for (let j = 0; j < 8; j++) {
      cx += (Math.random() - 0.5) * 80
      cy += (Math.random() - 0.5) * 80
      const nx = cx + (Math.random() - 0.5) * 60
      const ny = cy + (Math.random() - 0.5) * 60
      ctx.quadraticCurveTo(cx, cy, nx, ny)
    }
    ctx.stroke()
  }
  ctx.globalAlpha = 1

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(4, 4)
  return texture
}

function GoldOrnamentTexture(): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#c8a84b'
  ctx.fillRect(0, 0, 256, 256)

  // Grid pattern
  ctx.strokeStyle = '#a87a2a'
  ctx.lineWidth = 1
  for (let i = 0; i < 256; i += 32) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i, 256)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, i)
    ctx.lineTo(256, i)
    ctx.stroke()
  }

  // Floral motifs
  for (let x = 16; x < 256; x += 32) {
    for (let y = 16; y < 256; y += 32) {
      ctx.fillStyle = '#e8c870'
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()
      for (let a = 0; a < 8; a++) {
        const ax = x + Math.cos(a * Math.PI / 4) * 8
        const ay = y + Math.sin(a * Math.PI / 4) * 8
        ctx.beginPath()
        ctx.arc(ax, ay, 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(6, 2)
  return texture
}

export function GalleryEnvironment() {
  const whiteMarble = useMemo(() => MarbleTexture('#f0ece4', '#d0c8b8'), [])
  const darkMarble = useMemo(() => MarbleTexture('#1a1208', '#2a1e0e'), [])
  const goldOrnament = useMemo(() => GoldOrnamentTexture(), [])

  const floorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: whiteMarble,
    roughness: 0.1,
    metalness: 0.05,
    color: new THREE.Color('#e8e0d0'),
    envMapIntensity: 1.5,
  }), [whiteMarble])

  const ceilingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f8f4ec'),
    roughness: 0.6,
    metalness: 0,
  }), [])

  const wallMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f0ece2'),
    roughness: 0.8,
    metalness: 0,
  }), [])

  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c8a84b'),
    metalness: 0.95,
    roughness: 0.08,
    envMapIntensity: 2,
  }), [])

  const whiteGoldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e8e0cc'),
    metalness: 0.98,
    roughness: 0.04,
    envMapIntensity: 3,
  }), [])

  const columnMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: darkMarble,
    roughness: 0.15,
    metalness: 0.05,
    color: new THREE.Color('#e8e0d0'),
  }), [darkMarble])

  const W = 24   // gallery width
  const D = 40   // gallery depth
  const H = 6    // gallery height

  // Column positions along the sides
  const columnPositions: [number, number][] = []
  for (let z = -D / 2 + 4; z < D / 2 - 2; z += 6) {
    columnPositions.push([-W / 2 + 1, z])
    columnPositions.push([W / 2 - 1, z])
  }

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -H / 2, 0]} receiveShadow material={floorMaterial}>
        <planeGeometry args={[W, D]} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H / 2, 0]} material={ceilingMaterial}>
        <planeGeometry args={[W, D]} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 0, -D / 2]} material={wallMaterial} receiveShadow>
        <planeGeometry args={[W, H]} />
      </mesh>

      {/* Front wall */}
      <mesh position={[0, 0, D / 2]} rotation={[0, Math.PI, 0]} material={wallMaterial}>
        <planeGeometry args={[W, H]} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-W / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={wallMaterial} receiveShadow>
        <planeGeometry args={[D, H]} />
      </mesh>

      {/* Right wall */}
      <mesh position={[W / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={wallMaterial} receiveShadow>
        <planeGeometry args={[D, H]} />
      </mesh>

      {/* Gold floor border trim */}
      <mesh position={[0, -H / 2 + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={goldMaterial}>
        <ringGeometry args={[Math.min(W, D) / 2 - 0.5, Math.min(W, D) / 2, 64]} />
      </mesh>

      {/* Columns */}
      {columnPositions.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          {/* Column shaft */}
          <mesh material={columnMaterial} castShadow>
            <cylinderGeometry args={[0.25, 0.3, H - 0.6, 12]} />
          </mesh>
          {/* Capital */}
          <mesh position={[0, H / 2 - 0.3, 0]} material={whiteGoldMaterial}>
            <cylinderGeometry args={[0.45, 0.28, 0.3, 12]} />
          </mesh>
          {/* Base */}
          <mesh position={[0, -H / 2 + 0.15, 0]} material={goldMaterial}>
            <cylinderGeometry args={[0.4, 0.35, 0.3, 12]} />
          </mesh>
        </group>
      ))}

      {/* Gold ceiling molding */}
      {[-W / 2 + 0.3, W / 2 - 0.3].map((x, i) => (
        <mesh key={`mold-${i}`} position={[x, H / 2 - 0.2, 0]} material={goldMaterial}>
          <boxGeometry args={[0.12, 0.12, D]} />
        </mesh>
      ))}
      {[-D / 2 + 0.3, D / 2 - 0.3].map((z, i) => (
        <mesh key={`mold-z-${i}`} position={[0, H / 2 - 0.2, z]} rotation={[0, Math.PI / 2, 0]} material={goldMaterial}>
          <boxGeometry args={[0.12, 0.12, W]} />
        </mesh>
      ))}

      {/* Gold floor molding */}
      {[-W / 2 + 0.3, W / 2 - 0.3].map((x, i) => (
        <mesh key={`fmold-${i}`} position={[x, -H / 2 + 0.2, 0]} material={goldMaterial}>
          <boxGeometry args={[0.1, 0.1, D]} />
        </mesh>
      ))}

      {/* Ceiling chandelier base */}
      <mesh position={[0, H / 2 - 0.05, 0]} material={whiteGoldMaterial}>
        <cylinderGeometry args={[1.2, 1.2, 0.06, 32]} />
      </mesh>
      {/* Chandelier ring */}
      <mesh position={[0, H / 2 - 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
        <torusGeometry args={[0.8, 0.04, 12, 32]} />
      </mesh>
    </group>
  )
}
