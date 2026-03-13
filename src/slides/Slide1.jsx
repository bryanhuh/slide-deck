import { useState, useEffect } from "react";
import { useHlsVideo } from "../hooks/useHlsVideo";
import Logo from "../components/Logo";
import { SlideUpLine, BlurReveal } from "../components/AnimatedText";

const VIDEO_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const META = [
  { label: "Type", value: "Investor Deck" },
  { label: "Investor", value: "BlackRock" },
  { label: "Date", value: "February 2026" },
  { label: "Industry", value: "Artificial Intelligence" },
];

export default function Slide1({ isActive }) {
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
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-10 flex flex-col w-full h-full" key={activationCount}>
        <BlurReveal delay={0.1}>
          <div className="flex items-center justify-between px-[5%] pt-[3.5%]">
            <Logo />
            <div className="flex gap-8">
              {META.map((item) => (
                <div key={item.label} className="flex flex-col gap-[2px]">
                  <span className="text-[#80838e] text-[13px]">{item.label}</span>
                  <span className="text-white text-[13px]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </BlurReveal>

        <div className="px-[5%] mt-6">
          <div className="bg-white/15 h-px w-full" />
        </div>

        <div className="flex-1 flex items-end px-[5%] pb-[8%]">
          <h1
            className="text-white leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(48px, 10vw, 140px)" }}
          >
            <SlideUpLine delay={0.3} duration={0.7}>Innovation</SlideUpLine>
            <br />
            <SlideUpLine delay={0.4} duration={0.7}>and Growth</SlideUpLine>
          </h1>
        </div>
      </div>
    </div>
  );
}
