import React from 'react';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa'; // Ícones de Som

// Este componente recebe as funções e estados do App.jsx
export default function IntroScreen({ onEnter, isMuted, onToggleMute }) {
    return (
        <>
            {/* Botão de Som */}
            <button className="sound-toggle" onClick={onToggleMute}>
                {/* Troca o ícone se estiver mudo/não mudo */}
                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
            </button>
            
            {/* UI Principal */}
            <div className="intro-ui">
                <h1 className="title">Paradox World</h1>
                <p className="subtitle">A Jornada de Yesterday</p>
                {/* Chama a função do App.jsx ao clicar */}
                <button id="enter-btn" onClick={onEnter}>
                    Entrar
                </button>
            </div>
        </>
    );
}