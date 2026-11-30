"use client";

import { motion } from "framer-motion";

import Section from "../layout/Section";
import AnimatedImage from "../ui/AnimatedImage";

import {
  fadeUp,
  staggerContainer,
  easeLuxury,
} from "@/lib/motion";

const STORIES = [
  {
    title: "An Evening in Kyoto",
    description:
      "A ceremony shaped through candlelight, silence, and soft autumn textures.",
    image:
      "/images/signature-stories/evening-kyoto.avif",
  },
  {
    title: "The Garden Reception",
    description:
      "An intimate celebration composed beneath drifting florals and dusk skies.",
    image:
      "/images/signature-stories/garden-reception.avif",
  },
];

export default function SignatureStories() {
  return (
    <Section
      id="stories"
      className="bg-[#0F0F10] py-40 overflow-hidden"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-7xl mx-auto px-8"
      >
        {/* Section intro */}
        <motion.div
          variants={fadeUp}
          transition={{
            duration: 1,
            ease: easeLuxury,
          }}
          className="max-w-2xl mb-32"
        >
          <p
            className="
              uppercase
              tracking-[0.3em]
              text-[11px]
              text-white/35
              mb-6
            "
          >
            Signature Stories
          </p>

          <h2
            className="
              text-5xl md:text-7xl
              leading-[0.95]
              font-serif
              text-[#F5EFE7]
            "
          >
            Moments remembered
            long after
            the celebration fades.
          </h2>
        </motion.div>

        {/* Stories */}
        <div className="space-y-40">

          {STORIES.map((story, i) => (
            <motion.div
              key={story.title}
              variants={fadeUp}
              transition={{
                duration: 1.4,
                ease: easeLuxury,
              }}
              className="
                grid md:grid-cols-12
                gap-10 items-center
              "
            >
              {/* Image */}
              <div
                className={`
                  md:col-span-7
                  ${i % 2 !== 0 ? "md:order-2" : ""}
                `}
              >
                <AnimatedImage
                  src={story.image}
                  alt={story.title}
                />
              </div>

              {/* Text */}
              <div
                className={`
                  md:col-span-5
                  ${i % 2 !== 0 ? "md:order-1" : ""}
                `}
              >
                <h3
                  className="
                    text-3xl md:text-5xl
                    leading-tight
                    font-serif
                    text-[#F5EFE7]
                  "
                >
                  {story.title}
                </h3>

                <p
                  className="
                    mt-8
                    text-white/65
                    text-lg
                    leading-relaxed
                    max-w-md
                  "
                >
                  {story.description}
                </p>

                <button
                  className="
                    mt-10
                    text-sm
                    uppercase
                    tracking-[0.25em]
                    text-white/50
                    transition-opacity duration-500
                    hover:opacity-100
                  "
                >
                  Enter Story
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}