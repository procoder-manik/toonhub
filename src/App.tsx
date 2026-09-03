import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ImageData {
  src: string;
  bg: string;
  panel: string;
}

const IMAGES: ImageData[] = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', panel: '#F79B7F' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png', bg: '#6BBF7A', panel: '#85CC92' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', panel: '#ED9DC4' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', panel: '#8DC4FF' },
];

type Role = 'center' | 'left' | 'right' | 'back';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 640);

  // Preload images on mount
  useEffect(() => {
    IMAGES.forEach((img) => {
      const image = new Image();
      image.src = img.src;
    });
  }, []);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navigate = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex((prev) => {
        if (direction === 'next') {
          return (prev + 1) % 4;
        } else {
          return (prev + 3) % 4;
        }
      });
      setTimeout(() => {
        setIsAnimating(false);
      }, 650);
    },
    [isAnimating]
  );

  const getRole = (index: number): Role => {
    const center = activeIndex;
    const left = (activeIndex + 3) % 4;
    const right = (activeIndex + 1) % 4;
    const back = (activeIndex + 2) % 4;

    if (index === center) return 'center';
    if (index === left) return 'left';
    if (index === right) return 'right';
    return 'back';
  };

  const getRoleStyles = (role: Role) => {
    const baseTransition = 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)';

    const roleStyles: Record<Role, string> = {
      center: `
        transform: translateX(-50%) scale(${isMobile ? 1.25 : 1.68});
        filter: blur(0px);
        opacity: 1;
        z-index: 20;
        left: 50%;
        height: ${isMobile ? '60%' : '92%'};
        bottom: ${isMobile ? '22%' : 0};
      `,
      left: `
        transform: translateX(-50%) scale(1);
        filter: blur(2px);
        opacity: 0.85;
        z-index: 10;
        left: ${isMobile ? '20%' : '30%'};
        height: ${isMobile ? '16%' : '28%'};
        bottom: ${isMobile ? '32%' : '12%'};
      `,
      right: `
        transform: translateX(-50%) scale(1);
        filter: blur(2px);
        opacity: 0.85;
        z-index: 10;
        left: ${isMobile ? '80%' : '70%'};
        height: ${isMobile ? '16%' : '28%'};
        bottom: ${isMobile ? '32%' : '12%'};
      `,
      back: `
        transform: translateX(-50%) scale(1);
        filter: blur(4px);
        opacity: 1;
        z-index: 5;
        left: 50%;
        height: ${isMobile ? '13%' : '22%'};
        bottom: ${isMobile ? '32%' : '12%'};
      `,
    };

    return `${roleStyles[role]}; transition: ${baseTransition};`;
  };

  const currentBg = IMAGES[activeIndex].bg;

  return (
    <div
      className="relative w-full h-screen overflow-hidden font-inter"
      style={{
        backgroundColor: currentBg,
        transition: `background-color 650ms cubic-bezier(0.4,0,0.2,1)`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 50,
          opacity: 0.4,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Giant ghost text "3D SHAPE" */}
      <div
        className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
        style={{
          zIndex: 2,
          top: '18%',
        }}
      >
        <span
          className="font-anton uppercase whitespace-nowrap"
          style={{
            fontSize: 'clamp(90px, 28vw, 380px)',
            fontWeight: 900,
            color: 'white',
            opacity: 1,
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          3D SHAPE
        </span>
      </div>

      {/* Inner container */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Top-left brand label */}
        <div
          className="absolute text-xs font-semibold uppercase"
          style={{
            top: '1.5rem',
            left: isMobile ? '1rem' : '2rem',
            zIndex: 60,
            color: 'white',
            opacity: 0.9,
            letterSpacing: '0.18em',
          }}
        >
          TOONHUB
        </div>

        {/* Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((img, index) => {
            const role = getRole(index);
            return (
              <div
                key={index}
                className="absolute"
                style={{
                  aspectRatio: '0.6 / 1',
                  willChange: 'transform, filter, opacity',
                  ...((() => {
                    const styles: Record<string, string> = {};
                    const baseTransition = 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)';

                    if (role === 'center') {
                      styles.transform = `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`;
                      styles.filter = 'blur(0px)';
                      styles.opacity = '1';
                      styles.zIndex = '20';
                      styles.left = '50%';
                      styles.height = isMobile ? '60%' : '92%';
                      styles.bottom = isMobile ? '22%' : '0';
                    } else if (role === 'left') {
                      styles.transform = 'translateX(-50%) scale(1)';
                      styles.filter = 'blur(2px)';
                      styles.opacity = '0.85';
                      styles.zIndex = '10';
                      styles.left = isMobile ? '20%' : '30%';
                      styles.height = isMobile ? '16%' : '28%';
                      styles.bottom = isMobile ? '32%' : '12%';
                    } else if (role === 'right') {
                      styles.transform = 'translateX(-50%) scale(1)';
                      styles.filter = 'blur(2px)';
                      styles.opacity = '0.85';
                      styles.zIndex = '10';
                      styles.left = isMobile ? '80%' : '70%';
                      styles.height = isMobile ? '16%' : '28%';
                      styles.bottom = isMobile ? '32%' : '12%';
                    } else if (role === 'back') {
                      styles.transform = 'translateX(-50%) scale(1)';
                      styles.filter = 'blur(4px)';
                      styles.opacity = '1';
                      styles.zIndex = '5';
                      styles.left = '50%';
                      styles.height = isMobile ? '13%' : '22%';
                      styles.bottom = isMobile ? '32%' : '12%';
                    }

                    styles.transition = baseTransition;
                    return styles;
                  })()),
                }}
              >
                <img
                  src={img.src}
                  alt={`Figurine ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    draggable: false,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left text + nav buttons */}
        <div
          className="absolute flex flex-col"
          style={{
            bottom: isMobile ? '1.5rem' : '5rem',
            left: isMobile ? '1rem' : '6rem',
            zIndex: 60,
            maxWidth: '320px',
          }}
        >
          <p
            className="font-bold uppercase mb-2 sm:mb-3"
            style={{
              fontSize: isMobile ? '1rem' : '22px',
              color: 'white',
              opacity: 0.95,
              letterSpacing: '0.02em',
            }}
          >
            TOONHUB FIGURINES
          </p>
          <p
            className="hidden sm:block"
            style={{
              fontSize: '0.875rem',
              color: 'white',
              opacity: 0.85,
              lineHeight: 1.6,
              marginBottom: isMobile ? '1rem' : '1.25rem',
            }}
          >
            The artwork is stunning, shipped fully prepared. The finish is a vision, the 3D craft is flawless. Many thanks! Wishing you the win. Order now.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('prev')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white flex items-center justify-center bg-transparent transition-all duration-150 hover:scale-108 hover:bg-white/20"
              style={{
                width: isMobile ? '3rem' : '4rem',
                height: isMobile ? '3rem' : '4rem',
                backgroundColor: 'transparent',
                border: '2px solid white',
                cursor: 'pointer',
              }}
              aria-label="Previous"
            >
              <ArrowLeft size={26} strokeWidth={2.25} color="white" />
            </button>
            <button
              onClick={() => navigate('next')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white flex items-center justify-center bg-transparent transition-all duration-150 hover:scale-108 hover:bg-white/20"
              style={{
                width: isMobile ? '3rem' : '4rem',
                height: isMobile ? '3rem' : '4rem',
                backgroundColor: 'transparent',
                border: '2px solid white',
                cursor: 'pointer',
              }}
              aria-label="Next"
            >
              <ArrowRight size={26} strokeWidth={2.25} color="white" />
            </button>
          </div>
        </div>

        {/* Bottom-right link */}
        <a
          href="#"
          className="absolute flex items-center gap-2 font-anton uppercase"
          style={{
            bottom: isMobile ? '1.5rem' : '5rem',
            right: isMobile ? '1rem' : '2.5rem',
            zIndex: 60,
            fontSize: 'clamp(20px, 4vw, 56px)',
            fontWeight: 400,
            color: 'white',
            opacity: 0.95,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            transition: 'opacity 200ms',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.95')}
        >
          <span>DISCOVER IT</span>
          <ArrowRight
            size={isMobile ? 20 : 32}
            strokeWidth={2.25}
            style={{
              width: isMobile ? '1.25rem' : '2rem',
              height: isMobile ? '1.25rem' : '2rem',
            }}
          />
        </a>
      </div>
    </div>
  );
}

export default App;