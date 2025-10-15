import { useEffect, useRef } from 'react';

const CursorFollower = () => {
  const mousePosition = useRef({ x: -100, y: -100 });
  const cursorPosition = useRef({ x: -100, y: -100 });
  const cursorRef = useRef<HTMLDivElement>(null);

  const lagFactor = 0.12;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    let animationFrameId: number;

    const animateCursor = () => {
      const { x: targetX, y: targetY } = mousePosition.current;
      let { x: currentX, y: currentY } = cursorPosition.current;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * lagFactor;
      currentY += dy * lagFactor;

      cursorPosition.current = { x: currentX, y: currentY };
      
      if (cursorRef.current) {
        const size = 10;
        cursorRef.current.style.transform = `translate3d(${currentX - size/2}px, ${currentY - size/2}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed bg-teal-500/70 rounded-full pointer-events-none z-[9999] hidden md:block"
      style={{
        width: '10px',
        height: '10px',
        left: 0,
        top: 0,
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    />
  );
};

export default CursorFollower;
