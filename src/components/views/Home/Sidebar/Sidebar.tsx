import { FileTree } from './FileTree';
import { useRef, useState } from 'react';

export function Sidebar() {
  const MIN_WIDTH = 180;
  const MAX_WIDTH = 480;

  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const handleResize = (e: MouseEvent) => {
    e.preventDefault();
    if (isResizing) return;

    if (containerRef.current) {
      const width = Math.max(MIN_WIDTH, Math.min(e.clientX, MAX_WIDTH));
      containerRef.current.style.width = `${width}px`;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();

    setIsResizing(true);
    const onMouseUp = () => {
      document.removeEventListener('mousemove', handleResize);
      document.removeEventListener('mouseup', onMouseUp);
      setIsResizing(false);
    };
    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div className="flex w-[256px]" ref={containerRef}>
      <FileTree />
      <div
        className="w-1 h-full cursor-ew-resize"
        onMouseDown={(e) => handleMouseDown(e)}
      />
    </div>
  );
}
