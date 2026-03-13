import { useState, useEffect } from "react";
import { useHlsVideo } from "../hooks/useHlsVideo";
import Logo from "../components/Logo";
import { WordByWordReveal, BlurReveal } from "../components/AnimatedText";

const VIDEO_SRC = "https://stream.mux.com/BuGGTsiXq1T00WUb8qfURrHkTCbhrkfFLSv4uAOZzdhw.m3u8";

export default function Slide5({ isActive }) {
  const videoRef = useHlsVideo(VIDEO_SRC);
  const [activationCount, setActivationCount] = useState(0);

  useEffect(() => {
    if (isActive) setActivationCount((c) => c + 1);
  }, [isActive]);

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-[#131318]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute object-cover"
        style={{ width: "200%", height: "200%", bottom: 0, left: 0 }}
      />
      <div className="relative z-10 flex flex-col w-full h-full" key={activationCount}>
        <BlurReveal delay={0.05}>
          <div className="flex items-center justify-between px-[5%] pt-[3.5%]">
            <Logo />
            <span className="text-[#80838e] text-[20px] leading-[1.4]">05</span>
          </div>
        </BlurReveal>

        <div className="px-[5%] mt-6">
          <div className="bg-white/15 h-px w-full" />
        </div>

        <div className="flex-1" />

        <div className="max-w-[55%] px-[5%] pb-[5%]">
          <BlurReveal delay={0.15}>
            <p className="text-[#80838e]" style={{ fontSize: "clamp(12px, 1.2vw, 26px)" }}>
              Global Expansion
            </p>
          </BlurReveal>
          <div className="mt-3">
            <WordByWordReveal
              text="Opportunities across continents"
              className="text-white leading-[1.04]"
              style={{ fontSize: "clamp(20px, 4vw, 80px)" }}
              baseDelay={0.25}
              stagger={0.035}
              duration={0.55}
            />
          </div>
          <BlurReveal delay={0.6}>
            <p
              className="text-[#80838e] max-w-[680px] mt-4"
              style={{ fontSize: "clamp(12px, 1.1vw, 26px)" }}
            >
              Our global break-even journey aligns revenue with expenses worldwide. Through strategic
              cost management and international growth initiatives, we target break-even within 18
              months, fortifying a strong global financial foundation for success.
            </p>
          </BlurReveal>
        </div>
      </div>
    </div>
  );
}
