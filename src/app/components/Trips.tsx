import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { MapPin, Calendar } from "lucide-react";
import SlametImg from "../images/Slamet.webp";
import SindoroImg from "../images/Sindoro.webp";
import SumbingImg from "../images/Sumbing.webp";
const trips = [
  {
    location: "Mount Slamet, Central Java",
    date: "April 25, 2023",
    description:
      "Summited Mount Slamet through dense forests and rugged volcanic terrain.",
    image: SlametImg,
  },
  {
    location: "Mount Sumbing, Central Java",
    date: "April 10, 2024",
    description:
      "Walking above the clouds through vast savannas and silent ridgelines.",
    image: SumbingImg,
  },
  {
    location: "Mount Sindoro, Central Java",
    date: "June 17, 2024",
    description: "The city of lights, art, and endless inspiration",
    image: SindoroImg,
  },
];

export function Trips() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="trips"
      className="min-h-screen py-20 bg-white relative rounded-t-[60px] -mt-[60px] z-10"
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
            My Travels
          </h2>

          <div className="max-w-5xl mx-auto space-y-8">
            {trips.map((trip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: index * 0.15,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative overflow-hidden rounded-[40px] shadow-xl"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(148, 163, 184, 0.05) 0%, rgba(148, 163, 184, 0.15) 100%)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(148, 163, 184, 0.2)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100/10 via-transparent to-gray-100/10"></div>

                <div className="flex flex-col md:flex-row relative z-10">
                  <div className="md:w-1/2 h-64 md:h-auto overflow-hidden md:rounded-l-[40px]">
                    <img
                      src={trip.image}
                      alt={trip.location}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>

                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-slate-600 mb-3">
                      <MapPin size={20} />
                      <span
                        style={{
                          fontFamily:
                            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                          fontWeight: 600,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {trip.location}
                      </span>
                    </div>

                    <h3
                      className="text-3xl mb-3 text-slate-900"
                      style={{
                        fontFamily:
                          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {trip.location.split(",")[0]}
                    </h3>

                    <div className="flex items-center gap-2 text-gray-500 mb-4">
                      <Calendar size={16} />
                      <span
                        style={{
                          fontFamily:
                            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                          fontWeight: 400,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {trip.date}
                      </span>
                    </div>

                    <p
                      className="text-gray-700 text-lg"
                      style={{
                        fontFamily:
                          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {trip.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
