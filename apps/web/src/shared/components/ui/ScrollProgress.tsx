
import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const updateProgress = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;

        const scrollTop = window.scrollY;
        const scrollHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
          scrollHeight > 0
            ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
            : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${percentage / 100})`;
        }
      });
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={progressRef}
      className="fixed left-0 top-0 z-[9999] h-1 w-full bg-blue-500"
      style={{
        transform: "scaleX(0)",
        transformOrigin: "left center",
      }}
    />
  );
}
