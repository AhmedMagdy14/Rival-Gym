import React from "react";
import { motion } from "framer-motion";
import { Target, Users, Trophy, Zap } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Discipline",
    description:
      "Every rep counts. Every session matters. We build champions through consistent dedication.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Train alongside driven individuals who push you to exceed your limits every single day.",
  },
  {
    icon: Trophy,
    title: "Excellence",
    description:
      "We accept nothing less than your best. Mediocrity has no place within these walls.",
  },
  {
    icon: Zap,
    title: "Intensity",
    description:
      "High-energy environment designed to ignite your passion and fuel your transformation.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-zinc-950">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-950/20 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-red-500 font-bold text-sm tracking-widest uppercase">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mt-4 mb-6 leading-tight">
              MORE THAN A GYM.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                A MOVEMENT.
              </span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Founded in the heart of Cairo, Rival Gym was built on a simple
              belief:
              <span className="text-white font-semibold">
                {" "}
                everyone deserves access to world-class training.
              </span>
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We're not just another fitness center. We're a brotherhood of
              athletes, dreamers, and warriors who refuse to settle. Here,
              you'll find state-of-the-art equipment, expert coaching, and an
              atmosphere that transforms ordinary people into extraordinary
              versions of themselves.
            </p>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-red-600/20 to-orange-600/10 border-l-4 border-red-500 p-6 rounded-r-xl">
              <p className="text-white font-semibold text-xl italic">
                "Your only rival is the person you were yesterday."
              </p>
              <p className="text-gray-500 mt-2 text-sm">
                — Rival Gym Philosophy
              </p>
            </div>
          </motion.div>

          {/* Right - Values Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="group bg-zinc-900/50 border border-zinc-800 hover:border-red-600/50 rounded-2xl p-6 transition-all duration-300 hover:bg-zinc-900"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-600/30 transition-colors">
                  <value.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
