import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useHlsVideo } from "../hooks/useHlsVideo";
import Logo from "../components/Logo";
import { WordByWordReveal, BlurReveal } from "../components/AnimatedText";

const VIDEO_SRC = "https://stream.mux.com/Gs3wZfrtz6ZfqZqQ02c02Z7lugV00FGZvRpcqFTel66r3g.m3u8";
const EASE = [0.25, 0.1, 0.25, 1];
const YEARS = ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"];

function GradientDot({ size = 12, className = "" }) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 12 12">
      <defs>
        <radialGradient id="dotGrad">
          <stop offset="0%" stopColor="#7FBAFF" />
          <stop offset="100%" stopColor="#536EFB" />
        </radialGradient>
      </defs>
      <circle cx="6" cy="6" r="5" fill="url(#dotGrad)" stroke="white" strokeWidth="1" />
    </svg>
  );
}

function ChartArea() {
  const curvePath = "M0,200 C50,195 100,180 150,160 C200,140 250,130 300,110 C350,85 400,55 450,30 C480,15 500,5 520,0";
  const areaPath = curvePath + " L520,200 L0,200 Z";

  return (
    <div className="absolute bottom-0 right-0 w-[55%] h-[70%]">
      <svg className="w-full h-full" viewBox="0 0 520 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8238DC" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F75CB7" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8238DC" />
            <stop offset="100%" stopColor="#F75CB7" />
          </linearGradient>
          <linearGradient id="opacityLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0.15" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#areaFill)" />
        <path d={curvePath} fill="none" stroke="url(#opacityLine)" strokeWidth="24" />
        <path d={curvePath} fill="none" stroke="url(#lineGrad)" strokeWidth="4" />
      </svg>

      {/* Sector Marker */}
      <div className="absolute" style={{ bottom: "22%", left: "44%" }}>
        <span
          className="text-white tracking-tight block"
          style={{ fontSize: "clamp(32px, 4vw, 64px)" }}
        >
          32%
        </span>
        <div className="w-[2px] h-[40px] bg-white mx-auto" />
        <div className="w-[100px] h-[100px] rounded-full bg-white/[0.08] flex items-center justify-center mx-auto">
          <GradientDot size={16} />
        </div>
      </div>

      {/* Top Value */}
      <div className="absolute" style={{ top: "2%", right: "5%" }}>
        <span
          className="text-white tracking-tight block"
          style={{ fontSize: "clamp(32px, 4vw, 64px)" }}
        >
          127%
        </span>
        <div className="w-[2px] h-[50px] bg-white mx-auto" />
        <GradientDot size={12} className="mx-auto" />
      </div>

      {/* Mid Dot */}
      <div className="absolute" style={{ top: "40%", right: "35%" }}>
        <GradientDot size={12} />
      </div>
    </div>
  );
}

function XAxis() {
  return (
    <div className="absolute bottom-0 left-0 right-0">
      <div className="bg-[#1a2035] h-px w-full" />
      <div className="flex justify-between px-[5%] mt-2">
        {YEARS.map((year) => (
          <span
            key={year}
            className="text-[#80838e]"
            style={{ fontSize: "clamp(11px, 1vw, 18px)" }}
          >
            {year}
          </span>
        ))}
      </div>
      <div className="flex justify-between px-[5%] absolute top-0 w-full">
        {YEARS.map((_, i) => (
          <div key={i} className="w-px h-2 bg-[#1a2035]" />
        ))}
      </div>
    </div>
  );
}

export default function Slide3({ isActive }) {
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
        style={{ transform: "scale(-1, -1)", opacity: 0.5 }}
      />
      <div className="relative z-10 flex flex-col w-full h-full" key={activationCount}>
        <BlurReveal delay={0.05}>
          <div className="flex items-center justify-between px-[5%] pt-[3.5%]">
            <Logo />
            <span className="text-[#80838e] text-[20px] leading-[1.4]">03</span>
          </div>
        </BlurReveal>

        <div className="px-[5%] mt-6">
          <div className="bg-white/15 h-px w-full" />
        </div>

        <div className="max-w-[55%] px-[5%] pt-[3%]">
          <BlurReveal delay={0.15}>
            <p className="text-[#80838e]" style={{ fontSize: "clamp(12px, 1.2vw, 18px)" }}>
              Market Opportunity
            </p>
          </BlurReveal>
          <div className="mt-3">
            <WordByWordReveal
              text="At Viktory, we target a growing market for AI innovation, especially in cybersecurity and web3"
              className="text-white leading-[1.04]"
              style={{ fontSize: "clamp(20px, 3.2vw, 52px)" }}
              baseDelay={0.25}
              stagger={0.035}
              duration={0.55}
            />
          </div>
          <BlurReveal delay={0.8}>
            <p
              className="text-[#80838e] max-w-[90%] mt-4"
              style={{ fontSize: "clamp(12px, 1.1vw, 18px)" }}
            >
              We strategically focus on AI innovation at the intersection of cybersecurity and web3,
              meeting the growing demand for advanced solutions. Positioned at the forefront, we drive
              transformative technology in the evolving digital landscape.
            </p>
          </BlurReveal>
        </div>

        <motion.div
          className="absolute"
          style={{ bottom: "3%", left: 0, right: 0, top: "40%" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        >
          <ChartArea />
          <XAxis />
        </motion.div>
      </div>
    </div>
  );
}
