import { useRef, useEffect, useCallback } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraControllerProps {
  isPointerLocked: boolean
}

export function CameraController({ isPointerLocked }: CameraControllerProps) {
  const { camera } = useThree()
  const velocity = useRef(new THREE.Vector3())
  const keys = useRef<Record<string, boolean>>({})
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))

  useEffect(() => {
    const onKey = (e: KeyboardEvent, down: boolean) => {
      keys.current[e.key.toLowerCase()] = down
    }
    const onMove = (e: MouseEvent) => {
      if (!isPointerLocked) return
      euler.current.y -= e.movementX * 0.002
      euler.current.x -= e.movementY * 0.002
      euler.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, euler.current.x))
    }
    window.addEventListener('keydown', (e) => onKey(e, true))
    window.addEventListener('keyup', (e) => onKey(e, false))
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('keydown', (e) => onKey(e, true))
      window.removeEventListener('keyup', (e) => onKey(e, false))
      window.removeEventListener('mousemove', onMove)
    }
  }, [isPointerLocked])

  useFrame((_, delta) => {
    camera.quaternion.setFromEuler(euler.current)

    const speed = 4
    const dir = new THREE.Vector3()
    const fwd = new THREE.Vector3()
    const right = new THREE.Vector3()

    camera.getWorldDirection(fwd)
    fwd.y = 0
    fwd.normalize()
    right.crossVectors(fwd, new THREE.Vector3(0, 1, 0))

    const k = keys.current
    if (k['z'] || k['arrowup']) dir.add(fwd)
    if (k['s'] || k['arrowdown']) dir.sub(fwd)
    if (k['q'] || k['arrowleft']) dir.sub(right)
    if (k['d'] || k['arrowright']) dir.add(right)

    if (dir.length() > 0) dir.normalize()
    velocity.current.lerp(dir.multiplyScalar(speed), delta * 8)
    camera.position.addScaledVector(velocity.current, delta)

    // Clamp to gallery bounds
    camera.position.x = Math.max(-10, Math.min(10, camera.position.x))
    camera.position.z = Math.max(-17, Math.min(17, camera.position.z))
    camera.position.y = 0.2 // eye height
  })

  return null
}

export function GalleryLighting() {
  return (
    <>
      {/* Ambient - much brighter */}
      <ambientLight intensity={1.5} color="#fff8f0" />

      {/* Main overhead lights */}
      {[[-6, 5, -12], [6, 5, -12], [-6, 5, 0], [6, 5, 0], [-6, 5, 12], [6, 5, 12]].map(([x, y, z], i) => (
        <pointLight
          key={i}
          position={[x, y, z]}
          intensity={3}
          color="#fff8e8"
          distance={16}
          decay={2}
        />
      ))}

      {/* Chandelier warm glow */}
      <pointLight position={[0, 4.5, 0]} intensity={4} color="#ffd080" distance={20} decay={2} />

      {/* Fill lights from sides */}
      <pointLight position={[-8, 1, 0]} intensity={1.5} color="#fff4e0" distance={15} decay={2} />
      <pointLight position={[8, 1, 0]} intensity={1.5} color="#fff4e0" distance={15} decay={2} />

      {/* Directional fill */}
      <directionalLight position={[0, 5, 5]} intensity={1.0} color="#ffffff" />
    </>
  )
}
