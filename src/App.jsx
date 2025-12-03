import React, { useState, useRef, useEffect } from 'react';
import WorldCanvas from './components/WorldCanvas';
import IntroScreen from './components/IntroScreen';
import './style.css'; // Importa nosso CSS

export default function App() {
    // Estado para controlar qual tela mostrar
    const [showIntro, setShowIntro] = useState(true);
    // Estado para controlar o som (começa mudo, por exigência dos navegadores)
    const [isMuted, setIsMuted] = useState(true);
    
    // Referência direta para a tag <audio> (Hook do React)
    const audioRef = useRef(null);

    // Função que é passada para o botão de som
    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    // Efeito que sincroniza o estado 'isMuted' com o player de áudio HTML
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
            if (!isMuted) {
                // Tenta tocar a música (pode falhar se o usuário não interagiu)
                audioRef.current.play().catch(e => console.log("Áudio bloqueado pelo navegador."));
            }
        }
    }, [isMuted]);

    // Função para o botão "Entrar"
    const handleEnter = () => {
        // No futuro, aqui entra a animação GSAP de saída
        setShowIntro(false); 
        
        // Toca a música se não estiver mudo
        if (!isMuted) {
            audioRef.current.play().catch(e => console.log("Áudio bloqueado pelo navegador."));
        }
    };

    return (
        <>
            {/* O Player de Áudio (escondido) */}
            {/* O src="/audio/intro_music.mp3" referencia a pasta public/audio */}
            <audio ref={audioRef} src="/audio/intro_music.mp3" loop muted />
            
            {/* O Fundo 3D (sempre ativo no Z-index 1) */}
            <WorldCanvas />
            
            {/* A UI da Intro (no Z-index 10) */}
            {showIntro && (
                <IntroScreen 
                    onEnter={handleEnter} 
                    isMuted={isMuted} 
                    onToggleMute={toggleMute} 
                />
            )}
            
            {/* Conteúdo Principal (Ainda não criamos) */}
            {/* {!showIntro && (
                <MainContent />
            )} */}
        </>
    );
}