import React, { useMemo } from 'react';

interface CelestialBackgroundProps {
  showPetals?: boolean;
  intensity?: 'soft' | 'rich';
}

export const CelestialBackground: React.FC<CelestialBackgroundProps> = ({
  showPetals = true,
  intensity = 'rich',
}) => {
  const stars = useMemo(() => {
    const count = intensity === 'rich' ? 68 : 40;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 17.3 + (i % 7) * 5) % 100}%`,
      top: `${(i * 29.7 + (i % 5) * 11) % 100}%`,
      size: i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : 1.3,
      duration: `${3 + (i % 5) * 1.4}s`,
      delay: `${(i * 0.43) % 5}s`,
      color: i % 7 === 0 ? '#E5D2AA' : i % 11 === 0 ? '#F3D8D8' : '#FDFBF7',
    }));
  }, [intensity]);

  const petals = useMemo(() => {
    const count = intensity === 'rich' ? 16 : 9;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 13.7 + 4) % 96}%`,
      size: 10 + (i % 4) * 5,
      duration: `${16 + (i % 6) * 3.8}s`,
      delay: `${(i * 2.1) % 18}s`,
      drift: `${i % 2 === 0 ? '' : '-'}${45 + (i % 4) * 28}px`,
      rot: `${i % 2 === 0 ? '' : '-'}${220 + (i % 5) * 70}deg`,
      opacity: 0.3 + (i % 4) * 0.14,
    }));
  }, [intensity]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Velvety Midnight Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 15%, rgba(28, 37, 65, 0.72) 0%, rgba(11, 17, 32, 0.94) 48%, #060913 100%)',
        }}
      />

      {/* Soft Moonlight & Blush Nebula Glows */}
      <div
        className="absolute -top-40 right-[8%] w-[560px] h-[560px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FDFBF7 0%, #E5D2AA 42%, transparent 72%)' }}
      />
      <div
        className="absolute top-[42%] -left-32 w-[480px] h-[480px] rounded-full opacity-18 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #E9C5C8 0%, #D9C08C 40%, transparent 75%)' }}
      />
      <div
        className="absolute bottom-[-120px] right-[20%] w-[520px] h-[520px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D9C08C 0%, #1C2541 60%, transparent 80%)' }}
      />

      {/* Twinkling Starfield */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: star.size >= 2 ? `0 0 8px ${star.color}` : 'none',
              '--duration': star.duration,
              '--delay': star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Drifting White Lily Petals */}
      {showPetals &&
        petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute -top-8 animate-petal"
            style={
              {
                left: petal.left,
                '--duration': petal.duration,
                '--delay': petal.delay,
                '--drift': petal.drift,
                '--rot': petal.rot,
                opacity: petal.opacity,
              } as React.CSSProperties
            }
          >
            <svg
              width={petal.size}
              height={petal.size * 1.45}
              viewBox="0 0 24 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 1C6 8 2 18 5 27C7 32 17 32 19 27C22 18 18 8 12 1Z"
                fill="url(#fallingPetalGrad)"
              />
              <defs>
                <linearGradient id="fallingPetalGrad" x1="12" y1="1" x2="12" y2="33" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="0.65" stopColor="#F8F4EC" stopOpacity="0.82" />
                  <stop offset="1" stopColor="#E9C5C8" stopOpacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        ))}
    </div>
  );
};
