import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Code, Heart, Globe } from "lucide-react";

export function About() {
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="min-h-screen py-20 bg-white relative rounded-t-[60px] -mt-[60px] z-10">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="text-5xl md:text-6xl text-center mb-16 text-slate-900"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            About Me
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 - Liquid glass */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-[32px] shadow-xl relative overflow-hidden"
              style={{
                background: 'radial-gradient(circle at center, rgba(148, 163, 184, 0.05) 0%, rgba(148, 163, 184, 0.15) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-200/10 via-transparent to-gray-200/10"></div>
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-16 h-16 mb-6 rounded-full flex items-center justify-center shadow-lg relative overflow-hidden"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(100, 116, 139, 0.4) 0%, rgba(100, 116, 139, 0.7) 100%)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  <Code className="text-white" size={28} />
                </motion.div>
                <h3 className="text-2xl mb-4 text-slate-900" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif', fontWeight: 600, letterSpacing: '-0.01em' }}>
                Engineering & Systems
                </h3>
                <p className="text-gray-600" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif', fontWeight: 400, letterSpacing: '-0.01em' }}>
                Building structured, scalable web applications using modern technologies such as HTML, CSS, JavaScript, React, NestJS, Java, C++, Python, and C#. Focused on clean architecture, logic, and maintainable code.
                </p>
              </div>
            </motion.div>

            {/* Card 2 - Liquid glass */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-[32px] shadow-xl relative overflow-hidden"
              style={{
                background: 'radial-gradient(circle at center, rgba(156, 163, 175, 0.05) 0%, rgba(156, 163, 175, 0.15) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(156, 163, 175, 0.2)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200/10 via-transparent to-slate-200/10"></div>
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-16 h-16 mb-6 rounded-full flex items-center justify-center shadow-lg relative overflow-hidden"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(107, 114, 128, 0.4) 0%, rgba(107, 114, 128, 0.7) 100%)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  <Heart className="text-white" size={28} />
                </motion.div>
                <h3 className="text-2xl mb-4 text-slate-900" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif', fontWeight: 600, letterSpacing: '-0.01em' }}>
                Visual Storytelling
                </h3>
                <p className="text-gray-600" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif', fontWeight: 400, letterSpacing: '-0.01em' }}>
                Multimedia professional with experience since 2021, crafting engaging visual content for short films, commercials, and social media using Adobe Premiere Pro, Photoshop, and After Effects with strong narrative intention.
                </p>
              </div>
            </motion.div>

            {/* Card 3 - Liquid glass */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-[32px] shadow-xl relative overflow-hidden"
              style={{
                background: 'radial-gradient(circle at center, rgba(148, 163, 184, 0.05) 0%, rgba(148, 163, 184, 0.15) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-200/10 via-transparent to-gray-200/10"></div>
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-16 h-16 mb-6 rounded-full flex items-center justify-center shadow-lg relative overflow-hidden"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(100, 116, 139, 0.4) 0%, rgba(100, 116, 139, 0.7) 100%)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  <Globe className="text-white" size={28} />
                </motion.div>
                <h3 className="text-2xl mb-4 text-slate-900" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif', fontWeight: 600, letterSpacing: '-0.01em' }}>
                Interface & Experience
                </h3>
                <p className="text-gray-600" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif', fontWeight: 400, letterSpacing: '-0.01em' }}>
                Designing thoughtful UI/UX with attention to clarity, flow, and usability—bridging visual design and engineering to create interfaces that feel intentional and intuitive.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif', fontWeight: 400, letterSpacing: '-0.01em' }}>
            Multimedia professional and web developer with experience since 2021, combining visual storytelling with modern web development across multiple programming languages and frameworks.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
