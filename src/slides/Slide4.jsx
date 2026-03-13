import { useState, useEffect } from "react";
import { useHlsVideo } from "../hooks/useHlsVideo";
import Logo from "../components/Logo";
import { WordByWordReveal, BlurReveal } from "../components/AnimatedText";

const VIDEO_SRC = "https://stream.mux.com/PkFsoKeakRLgL01gjf02CRcSbsJ600Z00NvLr9eRZ92pLbA.m3u8";

export default function Slide4({ isActive }) {
  const videoRef = useHlsVideo(VIDEO_SRC);
  const [activationCount, setActivationCount] = useState(0);

  useEffect(() => {
    if (isActive) setActivationCount((c) => c + 1);
  }, [isActive]);

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-black">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 bottom-0 right-0 h-full object-cover"
        style={{ left: "400px" }}
      />
      <div className="relative z-10 flex flex-col w-full h-full" key={activationCount}>
        <div className="absolute top-0 left-0 right-0 pt-[3.5%]">
          <BlurReveal delay={0.05}>
            <div className="flex items-center justify-between px-[5%]">
              <Logo />
              <span className="text-[#80838e] text-[20px] leading-[1.4]">04</span>
            </div>
          </BlurReveal>
        </div>

        <div className="absolute px-[5%] left-0 right-0" style={{ top: "calc(3.5% + 52px)" }}>
          <div className="bg-white/15 h-px w-full" />
        </div>

        <div className="flex flex-col w-full h-full justify-center">
          <div className="max-w-[65%] px-[5%]">
            <BlurReveal delay={0.15}>
              <p className="text-[#80838e]" style={{ fontSize: "clamp(12px, 1.2vw, 26px)" }}>
                Sales and Distribution Channels
              </p>
            </BlurReveal>
            <div className="mt-3">
              <WordByWordReveal
                text="Our direct sales team engages with enterprises, while online platforms and strategic partnerships expand our outreach"
                className="text-white leading-[1.04]"
                style={{ fontSize: "clamp(20px, 4vw, 80px)" }}
                baseDelay={0.25}
                stagger={0.035}
                duration={0.55}
              />
            </div>
            <BlurReveal delay={1.2}>
              <p
                className="text-[#80838e] max-w-[784px] mt-4"
                style={{ fontSize: "clamp(12px, 1.1vw, 26px)" }}
              >
                Our direct engagement with enterprises ensures tailored solutions through
                consultations. Meanwhile, the strategic utilization of online platforms and
                partnerships significantly broadens our reach, ensuring impactful and diverse
                distribution.
              </p>
            </BlurReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
