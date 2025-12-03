import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, PerspectiveCamera } from '@react-three/drei';
import Rings from './rings'; // Importa nossos anéis

// Componente principal da cena 3D
export default function WorldCanvas() {
    return (
        <div id="canvas-container">
            {/* O componente Canvas inicia o WebGL */}
            <Canvas>
                {/* Suspense lida com o carregamento assíncrono de recursos 3D */}
                <Suspense fallback={null}>
                    {/* Luzes para que os anéis 'emissive' tenham profundidade */}
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    
                    {/* Câmera Padrão, posicionada a 5 unidades de Z */}
                    <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
                    
                    {/* Partículas de Estrela (Componente do Drei) */}
                    <Stars
                        radius={100}
                        depth={50}
                        count={10000}
                        factor={4}
                        saturation={1}
                        fade
                    />
                    
                    {/* Nossos anéis */}
                    <Rings />
                </Suspense>
            </Canvas>
        </div>
    );
}