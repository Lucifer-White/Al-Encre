"use client";

import { motion } from "framer-motion";

import Section from "../layout/Section";
import AnimatedImage from "../ui/AnimatedImage";

import {
  fadeUp,
  staggerContainer,
  easeLuxury,
} from "@/lib/motion";

const IMAGE =
  "/images/maison/atmosphere.avif";

export default function Maison() {
  return (
    <Section
      id="maison"
      className="bg-[#0F0F10] py-40"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="
          max-w-7xl mx-auto px-8
          grid md:grid-cols-12
          gap-16 items-center
        "
      >
        {/* Image */}
        <motion.div
          variants={fadeUp}
          transition={{
            duration: 1.2,
            ease: easeLuxury,
          }}
          className="md:col-span-5"
        >
          <AnimatedImage
            src={IMAGE}
            alt="Maison atmosphere"
          />
        </motion.div>

        {/* Content */}
        <div className="md:col-span-7 md:pl-12">

          {/* Whisper */}
          <motion.p
            variants={fadeUp}
            transition={{
              duration: 1,
              ease: easeLuxury,
            }}
            className="
              uppercase
              tracking-[0.3em]
              text-[11px]
              text-white/40
              mb-8
            "
          >
            The Maison
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            transition={{
              duration: 1.2,
              ease: easeLuxury,
            }}
            className="
              text-4xl md:text-6xl
              leading-[1.05]
              text-[#F5EFE7]
              font-serif
              max-w-2xl
            "
          >
            Weddings shaped with
            restraint,
            atmosphere,
            and intention.
          </motion.h2>

          {/* Body */}
          <motion.div
            variants={fadeUp}
            transition={{
              duration: 1.4,
              ease: easeLuxury,
            }}
            className="
              mt-12
              max-w-xl
              space-y-6
              text-white/65
              leading-relaxed
              text-lg
            "
          >
            <p>
              À l’Encre was conceived as a private bridal maison
              for couples drawn toward quiet beauty and enduring emotion.
            </p>

            <p>
              Each wedding is approached not simply as an event,
              but as a carefully composed experience —
              layered through texture, atmosphere, movement, and memory.
            </p>
          </motion.div>

          {/* Signature note */}
          <motion.div
            variants={fadeUp}
            transition={{
              duration: 1,
              ease: easeLuxury,
            }}
            className="mt-16"
          >
            <p
              className="
                italic
                text-white/35
                text-sm
                tracking-wide
              "
            >
              Designed for modern romanticism.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}