import { useGLTF } from '@react-three/drei';

export default function Model3D({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  return <primitive object={scene} scale={2.3} position={[0, -2, 0]} />;
}


// import { useGLTF } from '@react-three/drei';
// import { useState } from 'react';

// export default function Model3D({ modelPath }) {
//   const { scene, nodes } = useGLTF(modelPath);
//   const [hovered, setHovered] = useState(null);

//   return (
//     <group>
//       {Object.values(nodes).map((node, index) => {
//         if (!node.isMesh) return null;

//         return (
//           <mesh
//             key={index}
//             geometry={node.geometry}
//             material={node.material}
//             position={node.position}
//             onPointerOver={(e) => {
//               e.stopPropagation();
//               setHovered(index);
//             }}
//             onPointerOut={(e) => {
//               e.stopPropagation();
//               setHovered(null);
//             }}
//             onClick={(e) => {
//               e.stopPropagation();
//               alert(`Клик по объекту: ${node.name || 'Без имени'}`);
//             }}
//           >
//             <meshStandardMaterial
//               attach="material"
//               color={hovered === index ? 'orange' : node.material.color}
//             />
//           </mesh>
//         );
//       })}
//     </group>
//   );
// }
