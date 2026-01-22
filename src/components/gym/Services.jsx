import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, Flame, Heart, UserCheck } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description:
      "Build raw power and functional strength with our comprehensive weight training programs designed for all levels.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",
    features: [
      "Free Weights & Machines",
      "Progressive Overload Programs",
      "Strength Assessment",
    ],
  },
  {
    icon: Flame,
    title: "Bodybuilding",
    description:
      "Sculpt your physique with precision. Our bodybuilding programs focus on muscle hypertrophy and aesthetic development.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80",
    features: ["Hypertrophy Training", "Competition Prep", "Posing Guidance"],
  },
  {
    icon: Heart,
    title: "Cardio & Fitness",
    description:
      "Elevate your endurance and burn calories with our high-intensity cardio equipment and classes.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80",
    features: [
      "Modern Cardio Equipment",
      "HIIT Sessions",
      "Heart Rate Monitoring",
    ],
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    description:
      "Get customized 1-on-1 coaching from certified trainers who will guide you to achieve your specific goals.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    features: [
      "Custom Workout Plans",
      "Nutrition Guidance",
      "Progress Tracking",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full blur-[150px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600 rounded-full blur-[200px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-red-500 font-bold text-sm tracking-widest uppercase">
            Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
            FORGE YOUR
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              {" "}
              LEGACY
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Choose your path to greatness. Our specialized programs cater to
            every fitness goal, from building raw strength to achieving your
            dream physique.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
