import React, { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number; // ms per char
  delay?: number; // start delay in ms
  waitBeforeGlow?: number; // ms to wait after typing before simple glow
  glowDuration?: number; // ms to stay glowing
  className?: string; // extra classes
}

type AnimationState = 'typing' | 'waiting' | 'glowing' | 'resetting';

const TypingText: React.FC<TypingTextProps> = ({ 
  text, 
  speed = 100, 
  delay = 500,
  waitBeforeGlow = 1000,
  glowDuration = 2000,
  className = ""
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [animationState, setAnimationState] = useState<AnimationState>('resetting');

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    if (animationState === 'typing') {
      let index = 0;
      setDisplayedText('');
      intervalId = setInterval(() => {
        // Use functional state update to ensure we check the current text vs index correctly if needed,
        // but here 'text' is prop. 'index' is local.
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(intervalId);
          setAnimationState('waiting');
        }
      }, speed);
    } else if (animationState === 'waiting') {
      timeoutId = setTimeout(() => {
        setAnimationState('glowing');
      }, waitBeforeGlow);
    } else if (animationState === 'glowing') {
      timeoutId = setTimeout(() => {
        setAnimationState('resetting');
      }, glowDuration);
    } else if (animationState === 'resetting') {
      setDisplayedText('');
      timeoutId = setTimeout(() => {
        setAnimationState('typing');
      }, delay);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [animationState, text, speed, delay, waitBeforeGlow, glowDuration]);

  return (
    <span className={`${className} ${animationState === 'glowing' ? 'neon-text' : ''}`}>
      {displayedText}
      {/* Cursor is visible only during typing and waiting */}
      {(animationState === 'typing' || animationState === 'waiting') && (
        <span className="animate-cursor-blink inline-block ml-1 w-1 h-[1em] bg-white align-middle" />
      )}
      {/* 
        When resetting, we might want to hide everything or just show empty.
        Currently displayedText is reset to empty string immediately on 'resetting'.
      */}
    </span>
  );
};

export default TypingText;
