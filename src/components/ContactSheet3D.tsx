import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { SRGBColorSpace, TextureLoader, type Group, type Mesh } from 'three'
import { photographs } from '../data/photographs'
import { dimensions } from '../lib/images'

const TEXTURE_WIDTH = 960

function useSheetTextures() {
  const textures = useLoader(
    TextureLoader,
    photographs.map((photo) => `${import.meta.env.BASE_URL}images/${photo.id}/${TEXTURE_WIDTH}.jpg`),
  )

  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 4
    })
  }, [textures])

  return textures
}

function Frames() {
  const group = useRef<Group>(null)
  const meshes = useRef<Array<Mesh | null>>([])
  const textures = useSheetTextures()

  useFrame((state, delta) => {
    if (!group.current) return
    const targetY = state.pointer.x * 0.22 + Math.sin(state.clock.elapsedTime * 0.12) * 0.05
    const targetX = -state.pointer.y * 0.08
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.2)
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.2)

    meshes.current.forEach((mesh, index) => {
      if (!mesh) return
      const offset = index - (photographs.length - 1) / 2
      mesh.position.y = Math.sin(state.clock.elapsedTime * 0.6 + index * 0.9) * 0.035
      mesh.rotation.z = -offset * 0.012
    })
  })

  return (
    <group ref={group}>
      {photographs.map((photo, index) => {
        const offset = index - (photographs.length - 1) / 2
        const { width: pixelWidth, height: pixelHeight } = dimensions(photo.id)
        const height = 1.62
        const width = height * (pixelWidth / pixelHeight)

        return (
          <mesh
            key={photo.id}
            ref={(node) => {
              meshes.current[index] = node
            }}
            position={[offset * 1.95, 0, -Math.abs(offset) * 0.42]}
            rotation={[0, -offset * 0.14, 0]}
          >
            <planeGeometry args={[width, height]} />
            <meshBasicMaterial map={textures[index]} toneMapped={false} />
          </mesh>
        )
      })}
    </group>
  )
}

type ContactSheet3DProps = { onReady?: () => void }

export default function ContactSheet3D({ onReady }: ContactSheet3DProps) {
  return (
    <Canvas
      onCreated={() => onReady?.()}
      camera={{ position: [0, 0, 6.6], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      style={{ background: 'transparent' }}
    >
      <Frames />
    </Canvas>
  )
}
