import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, useRopeJoint } from '@react-three/rapier';
import { extend } from '@react-three/fiber';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

// Extend react-three-fiber with MeshLine and MeshLineMaterial
extend({ MeshLineGeometry, MeshLineMaterial });

export function Band() {
  const band = useRef<THREE.Mesh | null>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);

  const { width, height } = useThree((state) => state.size);
  const [curve] = useState(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(), 
    new THREE.Vector3(), 
    new THREE.Vector3(), 
    new THREE.Vector3()
  ]));

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);

  useFrame(() => {
    if (
      band.current &&
      fixed.current &&
      j1.current &&
      j2.current &&
      j3.current &&
      typeof j3.current.translation === 'function' &&
      typeof j2.current.translation === 'function' &&
      typeof j1.current.translation === 'function' &&
      typeof fixed.current.translation === 'function'
    ) {
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.translation());
      curve.points[2].copy(j1.current.translation());
      curve.points[3].copy(fixed.current.translation());
      // @ts-ignore
      band.current.geometry.setPoints(curve.getPoints(32));
    }
  });

  return (
    <>
      <RigidBody ref={fixed} type="fixed" />
      <RigidBody ref={j1} position={[0.5, 0, 0]} />
      <RigidBody ref={j2} position={[1, 0, 0]} />
      <RigidBody ref={j3} position={[1.5, 0, 0]} />
      <mesh ref={band}>
        {/* @ts-ignore */}
        <meshLineGeometry />
        {/* @ts-ignore */}
        <meshLineMaterial 
          color="white" 
          resolution={[width, height]} 
          lineWidth={1} 
        />
      </mesh>
    </>
  );
}
