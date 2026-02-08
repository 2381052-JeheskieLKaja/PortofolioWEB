import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import {
  Mail,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/2381052-JeheskieLKaja",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/jeheskiel-kaja-b2aab22a8",
  },
  { icon: Youtube, label: "Youtube", href: "https://youtube.com/jespath" },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/jeskykdjaa",
  },
  { icon: Mail, label: "Email", href: "mailto:your.email@example.com" },
];

export function Contact() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="contact"
      className="min-h-screen py-20 bg-gradient-to-br from-slate-800 via-gray-700 to-slate-900 text-white relative rounded-t-[60px] -mt-[60px] z-10"
    >
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2
            className="text-5xl md:text-6xl mb-8"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Let's Connect
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl mb-12 text-slate-300"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            I'm always open to new opportunities and collaborations. Feel free
            to reach out through any of these platforms!
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                }}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl relative overflow-hidden"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.2) 100%)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"></div>
                  <link.icon size={28} className="text-white relative z-10" />
                </div>
                <span
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
                  style={{
                    fontFamily:
                      '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pt-12 border-t border-white/20"
          >
            <p
              className="text-slate-400"
              style={{
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                fontWeight: 400,
                letterSpacing: "-0.01em",
              }}
            >
              © 2026 Jeheskiel Kaja. Built with passion and creativity.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
