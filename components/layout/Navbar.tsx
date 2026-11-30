"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  "Maison",
  "Couture",
  "Ceremony",
  "Memory",
  "Stories",
  "Inquiry",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          fixed top-0 left-0 right-0
          z-[100]
          px-6 md:px-10
          py-6
        "
      >
        <motion.div
          animate={{
            backgroundColor: scrolled
              ? "rgba(15,15,16,0.72)"
              : "rgba(15,15,16,0)",

            borderColor: scrolled
              ? "rgba(255,255,255,0.08)"
              : "rgba(255,255,255,0)",

            backdropFilter: scrolled
              ? "blur(20px)"
              : "blur(0px)",

            paddingTop: scrolled ? "18px" : "0px",
            paddingBottom: scrolled ? "18px" : "0px",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            max-w-7xl mx-auto
            border
            rounded-full
            px-8
          "
        >
          <div
            className="
              flex items-center justify-between
            "
          >
            {/* Brand */}
            <motion.div
              whileHover={{
                opacity: 0.8,
              }}
              className="
                text-[#F5EFE7]
                font-serif
                text-xl
                tracking-wide
              "
            >
              À l’Encre
            </motion.div>

            {/* Navigation */}
            <nav
              className="
                hidden md:flex
                items-center gap-10
              "
            >
              {NAV_ITEMS.map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{
                    opacity: 1,
                    y: -1,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="
                    relative
                    text-sm
                    tracking-[0.2em]
                    uppercase
                    text-white/45
                    hover:text-white/90
                    transition-colors duration-500
                  "
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* CTA */}
            <motion.button
              whileHover={{
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
              transition={{
                duration: 0.5,
              }}
              className="
                hidden md:block
                border border-white/10
                rounded-full
                px-6 py-3
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-white/70
              "
            >
              Begin
            </motion.button>
          </div>
        </motion.div>
      </motion.header>
    </AnimatePresence>
  );
}