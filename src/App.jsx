import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import NavigationDots from "./components/NavigationDots";
import Slide1 from "./slides/Slide1";
import Slide2 from "./slides/Slide2";
import Slide3 from "./slides/Slide3";
import Slide4 from "./slides/Slide4";
import Slide5 from "./slides/Slide5";

const SLIDES = [Slide1, Slide2, Slide3, Slide4, Slide5];
const TOTAL = SLIDES.length;

export default function App() {
  const [current, setCurrent] = useState(0);

  const navigate = useCallback(
    (dir) => {
      setCurrent((prev) => {
        if (dir === "next") return prev < TOTAL - 1 ? prev + 1 : prev;
        if (dir === "prev") return prev > 0 ? prev - 1 : prev;
        return dir;
      });
    },
    []
  );

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        navigate("next");
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        navigate("prev");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [navigate]);

  return (
    <div className="w-full h-full overflow-hidden bg-black" style={{ fontFamily: "'Aeonik', sans-serif" }}>
      <div className="relative w-full h-full">
        {SLIDES.map((SlideComponent, i) => {
          const isActive = i === current;
          return (
            <motion.div
              key={i}
              className="absolute inset-0 w-full h-full"
              animate={{
                opacity: isActive ? 1 : 0,
              }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              style={{
                zIndex: isActive ? 10 : 0,
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              <SlideComponent isActive={isActive} />
            </motion.div>
          );
        })}
      </div>
      <NavigationDots total={TOTAL} current={current} onNavigate={(i) => navigate(i)} />
    </div>
  );
}
