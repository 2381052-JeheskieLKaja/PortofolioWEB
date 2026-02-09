import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import profilepict from "../images/ProfilePict.png";
import test from "../images/HeroBg.webp";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden "
    >
      {/* Unblurred mountain background */}

      <div
        style={{ backgroundImage: `url(${test})` }}
        className="absolute inset-0 bg-cover bg-center blur-sm"
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-gray-800/40 to-slate-900/60"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Liquid glass avatar */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            className="w-32 h-32 mx-auto mb-8 rounded-full p-[2px] shadow-2xl relative"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.3) 100%)",
            }}
          >
            <div
              className="w-full h-full rounded-full backdrop-blur-xl flex items-center justify-center text-6xl relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 1) 100%)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-200/20 via-transparent to-gray-300/20"></div>
              <img src={profilepict} alt="Jeheskiel kaja" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-7xl mb-4 text-white"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {"<This is my Archive/>"}
            <span className="bg-gradient-to-r from-slate-200 to-white bg-clip-text text-transparent"></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-slate-200 mb-8"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            by Jeheskiel Kaja
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-4 justify-center"
          >
            {/* Liquid glass button - primary */}
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="px-8 py-3 rounded-full shadow-lg relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.4) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"></div>
              <span className="relative z-10 text-white drop-shadow-lg">
                About Me
              </span>
            </motion.a>

            {/* Liquid glass button - secondary */}
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="px-8 py-3 rounded-full shadow-lg relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.15) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent"></div>
              <span className="relative z-10 text-white drop-shadow-lg">
                My Portofolio
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-200"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}
