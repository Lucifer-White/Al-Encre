"use client";

import { motion } from "framer-motion";
import Section from "../layout/Section";

import {
  cinematicReveal,
  fadeUp,
  staggerContainer,
  easeLuxury,
} from "@/lib/motion";

const BACKGROUND =
  "/images/hero/bridal-editorial.avif";

export default function Hero() {
  return (
    <Section
      id="chapter-zero"
      className="relative min-h-screen overflow-hidden bg-[#0F0F10]"
    >
      {/* Background image */}
      <motion.div
        variants={cinematicReveal}
        initial="hidden"
        animate="visible"
        className="absolute inset-0"
      >
        <div
          className="
            absolute inset-0
            bg-black/45
            z-10
          "
        />

        <motion.img
          src={BACKGROUND}
          alt="Editorial bridal atmosphere"
          className="
            w-full h-full
            object-cover
            scale-[1.02]
          "
          animate={{
            scale: [1.02, 1.08],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Ambient gradient */}
      <div
        className="
          absolute inset-0 z-10
          bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]
        "
      />

      {/* Content */}
      <div
        className="
          relative z-20
          min-h-screen
          flex items-center
        "
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-8 w-full"
        >
          <div className="max-w-3xl">

            {/* Whisper */}
            <motion.p
              variants={fadeUp}
              transition={{
                duration: 1,
                ease: easeLuxury,
              }}
              className="
                uppercase tracking-[0.35em]
                text-[11px]
                text-white/50
                mb-8
              "
            >
              A private bridal maison
            </motion.p>

            {/* Main title */}
            <motion.h1
              variants={fadeUp}
              transition={{
                duration: 1.4,
                ease: easeLuxury,
              }}
              className="
                text-[clamp(4rem,10vw,8rem)]
                leading-[0.9]
                text-[#F5EFE7]
                font-serif
              "
            >
              À l’Encre
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              variants={fadeUp}
              transition={{
                duration: 1.2,
                ease: easeLuxury,
              }}
              className="
                mt-10
                max-w-xl
                text-lg md:text-xl
                leading-relaxed
                text-white/70
              "
            >
              Weddings composed with quiet elegance,
              cinematic intimacy,
              and timeless atmosphere.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              transition={{
                duration: 1,
                ease: easeLuxury,
              }}
              className="mt-14"
            >
              <button
                className="
                  group
                  relative
                  overflow-hidden
                  border border-white/20
                  px-8 py-4
                  text-sm uppercase tracking-[0.25em]
                  text-white
                  transition-all duration-700
                  hover:border-white/40
                  hover:bg-white/10
                "
              >
                Begin the Story
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="
          absolute bottom-0 left-0 right-0
          h-48
          bg-gradient-to-b
          from-transparent
          to-[#0F0F10]
          z-20
        "
      />
    </Section>
  );
}