"use client";

import { motion } from "framer-motion";

import Section from "../layout/Section";

import {
  fadeUp,
  staggerContainer,
  easeLuxury,
} from "@/lib/motion";

export default function Inquiry() {
  return (
    <Section
      id="inquiry"
      className="bg-[#0F0F10] py-40 border-t border-white/10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-3xl mx-auto px-8 text-center"
      >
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
            text-white/35
            mb-8
          "
        >
          Begin the First Conversation
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          transition={{
            duration: 1.2,
            ease: easeLuxury,
          }}
          className="
            text-5xl md:text-7xl
            leading-[0.95]
            font-serif
            text-[#F5EFE7]
          "
        >
          Some stories
          deserve to be
          composed carefully.
        </motion.h2>

        {/* Body */}
        <motion.p
          variants={fadeUp}
          transition={{
            duration: 1.2,
            ease: easeLuxury,
          }}
          className="
            mt-10
            text-lg
            leading-relaxed
            text-white/60
            max-w-2xl
            mx-auto
          "
        >
          We take on a limited number of celebrations each season,
          allowing every wedding to be approached
          with intimacy, intention, and emotional precision.
        </motion.p>

        {/* Form */}
        <motion.form
          variants={fadeUp}
          transition={{
            duration: 1.4,
            ease: easeLuxury,
          }}
          className="
            mt-20
            space-y-10
            text-left
          "
        >
          {/* Name */}
          <div>
            <label className="block text-white/40 text-sm mb-4 tracking-wide">
              Your Name
            </label>

            <input
              type="text"
              className="
                w-full
                bg-transparent
                border-b border-white/20
                pb-4
                text-white
                outline-none
                transition-colors duration-500
                focus:border-white/60
              "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white/40 text-sm mb-4 tracking-wide">
              Email Address
            </label>

            <input
              type="email"
              className="
                w-full
                bg-transparent
                border-b border-white/20
                pb-4
                text-white
                outline-none
                transition-colors duration-500
                focus:border-white/60
              "
            />
          </div>

          {/* Vision */}
          <div>
            <label className="block text-white/40 text-sm mb-4 tracking-wide">
              Tell us about the atmosphere you envision
            </label>

            <textarea
              rows={5}
              className="
                w-full
                bg-transparent
                border-b border-white/20
                pb-4
                text-white
                outline-none
                resize-none
                transition-colors duration-500
                focus:border-white/60
              "
            />
          </div>

          {/* Button */}
          <div className="pt-10 text-center">
            <button
              className="
                border border-white/20
                px-10 py-5
                uppercase
                tracking-[0.25em]
                text-sm
                text-white
                transition-all duration-700
                hover:bg-white/10
                hover:border-white/40
              "
            >
              Send Inquiry
            </button>
          </div>
        </motion.form>
      </motion.div>
    </Section>
  );
}