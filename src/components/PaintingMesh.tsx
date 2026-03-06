import { useRef, useMemo, useState, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Painting } from '../data/paintings'

interface PaintingMeshProps {
  painting: Painting
  position: [number, number, number]
  rotation: [number, number, number]
  onSelect: (painting: Painting | null) => void
  isSelected: boolean
}

function generatePaintingTexture(colors: string[]): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  // Create gradient background
  const gradient = ctx.createLinearGradient(0, 0, 512, 512)
  colors.forEach((color, i) => {
    gradient.addColorStop(i / (colors.length - 1), color)
  })
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 512)

  // Add painted texture layers
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const r = Math.random() * 60 + 10
    const colorIndex = Math.floor(Math.random() * colors.length)
    const radial = ctx.createRadialGradient(x, y, 0, x, y, r)
    radial.addColorStop(0, colors[colorIndex] + 'aa')
    radial.addColorStop(1, colors[colorIndex] + '00')
    ctx.fillStyle = radial
    ctx.beginPath()
    ctx.ellipse(x, y, r, r * (0.5 + Math.random()), Math.random() * Math.PI, 0, Math.PI * 2)
    ctx.fill()
  }

  // Add brush strokes
  for (let i = 0; i < 40; i++) {
    const x1 = Math.random() * 512
    const y1 = Math.random() * 512
    const colorIndex = Math.floor(Math.random() * colors.length)
    ctx.strokeStyle = colors[colorIndex] + '88'
    ctx.lineWidth = Math.random() * 8 + 2
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.quadraticCurveTo(
      x1 + (Math.random() - 0.5) * 100,
      y1 + (Math.random() - 0.5) * 100,
      x1 + (Math.random() - 0.5) * 150,
      y1 + (Math.random() - 0.5) * 150
    )
    ctx.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  return texture
}

export function GoldFrame({ width, height }: { width: number; height: number }) {
  const frameThickness = 0.08
  const frameDepth = 0.06
  const ornamentSize = 0.05

  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c8a84b'),
    metalness: 0.95,
    roughness: 0.1,
    envMapIntensity: 2.0,
  }), [])

  const whiteGoldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e8e0cc'),
    metalness: 0.98,
    roughness: 0.05,
    envMapIntensity: 3.0,
  }), [])

  const hw = width / 2 + frameThickness
  const hh = height / 2 + frameThickness

  return (
    <group>
      {/* Top bar */}
      <mesh position={[0, height / 2 + frameThickness / 2, 0]} material={whiteGoldMaterial}>
        <boxGeometry args={[width + frameThickness * 2, frameThickness, frameDepth]} />
      </mesh>
      {/* Bottom bar */}
      <mesh position={[0, -height / 2 - frameThickness / 2, 0]} material={whiteGoldMaterial}>
        <boxGeometry args={[width + frameThickness * 2, frameThickness, frameDepth]} />
      </mesh>
      {/* Left bar */}
      <mesh position={[-width / 2 - frameThickness / 2, 0, 0]} material={whiteGoldMaterial}>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
      </mesh>
      {/* Right bar */}
      <mesh position={[width / 2 + frameThickness / 2, 0, 0]} material={whiteGoldMaterial}>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
      </mesh>

      {/* Corner ornaments */}
      {[[-hw, hh], [hw, hh], [-hw, -hh], [hw, -hh]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.01]} material={goldMaterial}>
          <sphereGeometry args={[ornamentSize, 8, 8]} />
        </mesh>
      ))}

      {/* Inner gold liner */}
      {[
        [0, height / 2 + frameThickness * 0.15, 0.01, width + frameThickness * 0.3, frameThickness * 0.15, 0.01],
        [0, -height / 2 - frameThickness * 0.15, 0.01, width + frameThickness * 0.3, frameThickness * 0.15, 0.01],
        [-width / 2 - frameThickness * 0.15, 0, 0.01, frameThickness * 0.15, height, 0.01],
        [width / 2 + frameThickness * 0.15, 0, 0.01, frameThickness * 0.15, height, 0.01],
      ].map(([px, py, pz, gx, gy, gz], i) => (
        <mesh key={`liner-${i}`} position={[px as number, py as number, pz as number]} material={goldMaterial}>
          <boxGeometry args={[gx as number, gy as number, gz as number]} />
        </mesh>
      ))}
    </group>
  )
}

export function PaintingMesh({ painting, position, rotation, onSelect, isSelected }: PaintingMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  const texture = useMemo(() => generatePaintingTexture(painting.colors), [painting.colors])

  const paintingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.7,
    metalness: 0.0,
  }), [texture])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const targetZ = isSelected ? 0.25 : hovered ? 0.05 : 0
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, delta * 4)
  })

  return (
    <group position={position} rotation={rotation}>
      <GoldFrame width={painting.width} height={painting.height} />

      {/* Painting canvas */}
      <mesh
        ref={meshRef}
        position={[0, 0, 0.01]}
        onClick={() => onSelect(isSelected ? null : painting)}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        material={paintingMaterial}
      >
        <planeGeometry args={[painting.width, painting.height]} />
      </mesh>

      {/* Spotlight cone */}
      <pointLight
        position={[0, 1.2, 0.6]}
        intensity={isSelected ? 6 : hovered ? 3.5 : 2.5}
        color={new THREE.Color('#fff8e8')}
        distance={4}
        decay={2}
      />

      {/* Plaque */}
      <group position={[0, -painting.height / 2 - 0.18, 0.02]}>
        <RoundedBox args={[painting.width * 0.6, 0.12, 0.01]} radius={0.01}>
          <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.1} />
        </RoundedBox>
        <Suspense fallback={null}>
          <Text
            position={[0, 0.02, 0.01]}
            fontSize={0.03}
            color="#1a1200"
            anchorX="center"
            anchorY="middle"
            maxWidth={painting.width * 0.55}
          >
            {painting.title}
          </Text>
          <Text
            position={[0, -0.025, 0.01]}
            fontSize={0.022}
            color="#3a2a00"
            anchorX="center"
            anchorY="middle"
          >
            {painting.artist} · {painting.year}
          </Text>
        </Suspense>
      </group>
    </group>
  )
}
