"use client";

import { motion } from "framer-motion";
import AnimatedImage from "../ui/AnimatedImage";

import {
  fadeUp,
  staggerContainer,
  easeLuxury,
} from "@/lib/motion";

type EditorialServiceProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
};

export default function EditorialService({
  id, 
  eyebrow,
  title,
  description,
  image,
  reverse = false,
}: EditorialServiceProps) {
  return (
    <motion.section
      id={id}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="
        py-40
        bg-[#0F0F10]
      "
    >
      <div
        className={`
          max-w-7xl mx-auto px-8
          grid md:grid-cols-12 gap-16 items-center
          ${reverse ? "md:flex-row-reverse" : ""}
        `}
      >
        {/* Image */}
        <motion.div
          variants={fadeUp}
          transition={{
            duration: 1.4,
            ease: easeLuxury,
          }}
          className={`
            md:col-span-6
            ${reverse ? "md:order-2" : ""}
          `}
        >
          <AnimatedImage
            src={image}
            alt={title}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          variants={fadeUp}
          transition={{
            duration: 1.2,
            ease: easeLuxury,
          }}
          className={`
            md:col-span-6
            ${reverse ? "md:order-1" : ""}
          `}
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
            {eyebrow}
          </p>

          <h2
            className="
              text-5xl md:text-7xl
              leading-[0.95]
              text-[#F5EFE7]
              font-serif
              max-w-xl
            "
          >
            {title}
          </h2>

          <p
            className="
              mt-10
              max-w-lg
              text-lg
              leading-relaxed
              text-white/65
            "
          >
            {description}
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}