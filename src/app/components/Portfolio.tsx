import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { ExternalLink } from "lucide-react";
import ExtraPocketImage from "../images/Extra-Pocket-Mobile-App.webp";
import CloningWebsiteImage from "../images/Cloning-Website.webp";
import GoogleDriveImage from "../images/googledrive.webp";
import SocialMediaImage from "../images/medsos.webp";

const projects = [
  {
    title: "Extra Pocket Mobile App",
    description:
      "A mobile app design mockup developed as a university semester project, focusing on user interface design and front-end implementation.",
    image: ExtraPocketImage,
    tags: ["Figma", "Android Studio", "Java"],
  },
  {
    title: "Project Cloning Website",
    description:
      "A corporate website cloning project developed from scratch as a university assignment, focusing on layout accuracy, responsive design, and front-end implementation.",
    image: CloningWebsiteImage,
    tags: ["HTML", "Tailwind CSS", "Vercel"],
    link: "https://cloning-website-perusahaan.vercel.app/",
  },
  {
    title: "Google Drive",
    description:
      "A visual exploration of digital workspace aesthetics through design, motion, and video storytelling.",
    image: GoogleDriveImage,
    tags: ["Design", "Video Edit", "Animation"],
    link : "https://drive.google.com/drive/folders/1lpx3ANx0VGdVIB94GqVc8b6RMVIVErjg?usp=sharing",
  },
  {
    title: "Social Media Manager",
    description:
      "Oversaw social media accounts, producing engaging content while analyzing performance to improve reach and interaction.",
    image: SocialMediaImage,
    tags: ["Content Creation", "Visual Design", "Engagement"],
  },
  {
    title: "Broadcasting Livestream",
    description:
      "Delivered high-quality livestream broadcasts through precise camera handling, audio management, and live production control.",
    image:
      "https://images.unsplash.com/photo-1666723043169-22e29545675c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MDE3NjM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Vmix", "OBS Studio", "Atem Switcher"],
  },
  {
    title: "Coming Soon",
    description: "Will be announced",
    image:
      "https://images.unsplash.com/photo-1666723043169-22e29545675c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MDE3NjM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Soon", "Soon", "Soon"],
  },
];

export function Portfolio() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="portfolio"
      className="min-h-screen py-20 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 relative rounded-t-[60px] -mt-[60px] z-10"
    >
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="text-5xl md:text-6xl text-center mb-16 text-slate-900"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            My Portfolio
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.a
                href={project.link ? project.link : undefined}
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.15,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative overflow-hidden rounded-[32px] shadow-xl cursor-pointer"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.6) 100%)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.5)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-slate-100/20"></div>

                <div className="relative h-64 overflow-hidden rounded-t-[32px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-end justify-end p-6"
                    style={{
                      background:
                        "radial-gradient(circle at center, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                    }}
                  >
                    <ExternalLink className="text-white" size={24} />
                  </motion.div>
                </div>

                <div className="p-6 relative z-10">
                  <h3
                    className="text-2xl mb-2 text-slate-900"
                    style={{
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-gray-600 mb-4"
                    style={{
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                      fontWeight: 400,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tagIndex}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 rounded-full text-slate-700 text-sm relative overflow-hidden"
                        style={{
                          background:
                            "radial-gradient(circle at center, rgba(148, 163, 184, 0.1) 0%, rgba(148, 163, 184, 0.25) 100%)",
                          backdropFilter: "blur(10px)",
                          WebkitBackdropFilter: "blur(10px)",
                          border: "1px solid rgba(148, 163, 184, 0.3)",
                          fontFamily:
                            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
