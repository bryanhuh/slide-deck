import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useHlsVideo } from "../hooks/useHlsVideo";
import Logo from "../components/Logo";
import { WordByWordReveal, BlurReveal } from "../components/AnimatedText";

const VIDEO_SRC = "https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8";
const EASE = [0.25, 0.1, 0.25, 1];

const STATS = [
  { value: "80%", label: "Face data complexity" },
  { value: "63%", label: "Struggle with AI integration" },
  { value: "47%", label: "Delay decisions due to bottlenecks" },
];

export default function Slide2({ isActive }) {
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
        <BlurReveal delay={0.05}>
          <div className="flex items-center justify-between px-[5%] pt-[3.5%]">
            <Logo />
            <span className="text-[#80838e] text-[20px] leading-[1.4]">02</span>
          </div>
        </BlurReveal>

        <div className="px-[5%] mt-6">
          <div className="bg-white/15 h-px w-full" />
        </div>

        <div className="flex flex-col flex-1 justify-between pt-[4%] pb-[5%] px-[5%]">
          <div className="max-w-[85%]">
            <BlurReveal delay={0.15}>
              <p className="text-[#80838e]" style={{ fontSize: "clamp(12px, 1.2vw, 18px)" }}>
                Problem Statement
              </p>
            </BlurReveal>
            <div className="mt-3">
              <WordByWordReveal
                text="In the realm of AI, businesses face challenges in data analysis, decision-making bottlenecks, and seamless integration of AI solutions"
                className="text-white leading-[1.04]"
                style={{ fontSize: "clamp(22px, 3.5vw, 56px)" }}
                baseDelay={0.25}
                stagger={0.035}
                duration={0.55}
              />
            </div>
          </div>

          <div className="flex gap-4 w-full">
            {STATS.map((stat, index) => (
              <motion.div
                key={index}
                className="flex flex-1 flex-col gap-3 min-w-0"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + index * 0.1,
                  ease: EASE,
                }}
              >
                <span
                  className="text-white leading-[0.96] tracking-tight"
                  style={{ fontSize: "clamp(32px, 6vw, 96px)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-white leading-[1.4]"
                  style={{ fontSize: "clamp(13px, 1.2vw, 20px)" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
