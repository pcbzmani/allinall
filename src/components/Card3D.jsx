import React, { useRef, useCallback, useEffect, useState } from 'react';

function shouldDisableTilt() {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function Card3D({ children, className = '', style = {}, intensity = 12, ...rest }) {
  const cardRef = useRef(null);
  const [tiltDisabled, setTiltDisabled] = useState(shouldDisableTilt);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const hoverNoneQuery = window.matchMedia('(hover: none)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const disabled = coarseQuery.matches || hoverNoneQuery.matches || reducedMotionQuery.matches;
      setTiltDisabled(disabled);
      if (disabled && cardRef.current) {
        cardRef.current.style.transform = '';
        cardRef.current.style.background = '';
      }
    };

    coarseQuery.addEventListener('change', update);
    hoverNoneQuery.addEventListener('change', update);
    reducedMotionQuery.addEventListener('change', update);

    return () => {
      coarseQuery.removeEventListener('change', update);
      hoverNoneQuery.removeEventListener('change', update);
      reducedMotionQuery.removeEventListener('change', update);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (tiltDisabled) return;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -intensity;
      const rotateY = ((x - centerX) / centerX) * intensity;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;

      const gradX = (x / rect.width) * 100;
      const gradY = (y / rect.height) * 100;
      card.style.background = `
        radial-gradient(circle at ${gradX}% ${gradY}%, rgba(56, 189, 248, 0.08) 0%, transparent 50%),
        var(--bg-card)
      `;
    },
    [intensity, tiltDisabled]
  );

  const handleMouseLeave = useCallback(() => {
    if (tiltDisabled) return;
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = '';
    card.style.background = '';
  }, [tiltDisabled]);

  return (
    <div
      ref={cardRef}
      className={className}
      style={{
        ...style,
        transformStyle: tiltDisabled ? undefined : 'preserve-3d',
        transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
      }}
      onMouseMove={tiltDisabled ? undefined : handleMouseMove}
      onMouseLeave={tiltDisabled ? undefined : handleMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
