import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// Este componente cria um único anel
function Ring({ config }) {
    const ringRef = useRef();

    // useFrame é o "Loop de Animação" (o animate() de antes)
    // Ele roda a cada frame e permite manipular as propriedades 3D
    useFrame((state, delta) => {
        const elapsedTime = state.clock.getElapsedTime();
        const speed = config.speed;
        // A rotação inicial é armazenada na config, garantindo que a rotação seja sempre baseada no tempo
        const initialRot = config.rotation; 
        
        ringRef.current.rotation.x = initialRot.x + (elapsedTime * speed.x);
        ringRef.current.rotation.y = initialRot.y + (elapsedTime * speed.y);
        ringRef.current.rotation.z = initialRot.z + (elapsedTime * speed.z);
    });

    return (
        // A tag mesh representa nosso objeto 3D
        <mesh ref={ringRef} rotation={config.rotation}>
            {/* TorusGeometry é a geometria de um anel */}
            <torusGeometry args={[config.radius, config.tube, 16, 100]} />
            {/* meshPhongMaterial é o material que brilha (emissive) */}
            <meshPhongMaterial
                color={config.color}
                emissive={config.color}
                emissiveIntensity={config.emissiveIntensity}
                shininess={100}
            />
        </mesh>
    );
}

// Este componente agrupa todos os anéis
export default function Rings() {
    const groupRef = useRef();
    // Importante: THREE.Vector3 precisa ser usado, então criamos ele aqui se o THREE estiver global.
    // Se não, você pode importar THREE no topo: import * as THREE from 'three';
    const THREE = window.THREE || require('three'); 

    // Configuração dos nossos anéis (Cores e Velocidades)
    const ringConfig = [
        { radius: 2.0, tube: 0.04, color: 0x00ffff, emissiveIntensity: 0.6, rotation: new THREE.Vector3(0, 0, 0), speed: { x: 0, y: 0.1, z: 0 } },
        { radius: 2.1, tube: 0.03, color: 0x9e00ff, emissiveIntensity: 0.8, rotation: new THREE.Vector3(Math.PI / 2, 0, 0), speed: { x: 0.2, y: 0, z: 0 } },
        { radius: 1.9, tube: 0.05, color: 0x00ffff, emissiveIntensity: 0.6, rotation: new THREE.Vector3(0, Math.PI / 2, 0), speed: { x: 0.05, y: 0, z: 0.15 } },
        { radius: 1.8, tube: 0.02, color: 0x9e00ff, emissiveIntensity: 0.8, rotation: new THREE.Vector3(0.5, 0.8, 0), speed: { x: -0.1, y: -0.05, z: 0 } },
    ];

    // Gira o grupo todo lentamente
    useFrame((state) => {
        groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    });

    return (
        <group ref={groupRef} dispose={null}>
            {ringConfig.map((config, index) => (
                <Ring key={index} config={config} />
            ))}
        </group>
    );
}