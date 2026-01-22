import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Facebook } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    content: "41 Othman Amin, Huckstep, El Nozha, Cairo Governorate 4473130",
    subtext: "Location Code: 49G9+P6 El Nozha",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "010 03527758",
    link: "tel:+201003527758",
  },
  {
    icon: Clock,
    title: "Hours",
    content: "Opens at 10:00 AM",
    subtext: "Check our schedule for details",
  },
  {
    icon: Facebook,
    title: "Facebook",
    content: "Follow us on Facebook",
    link: "https://facebook.com",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-zinc-950">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-red-950/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-red-500 font-bold text-sm tracking-widest uppercase">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
            VISIT
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              {" "}
              RIVAL GYM
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Ready to start your fitness journey? Visit us today or get in touch.
            Our team is ready to help you achieve your goals.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-zinc-900/50 border border-zinc-800 hover:border-red-600/30 rounded-2xl p-5 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="w-10 h-10 bg-red-600/20 rounded-xl flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-red-500" />
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-gray-400 text-sm hover:text-red-500 transition-colors"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-gray-400 text-sm">{item.content}</p>
                  )}
                  {item.subtext && (
                    <p className="text-gray-600 text-xs mt-1">{item.subtext}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden border border-zinc-800 h-96 md:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3452.8831748775753!2d31.366769!3d30.127292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDA3JzM4LjMiTiAzMcKwMjInMDAuNCJF!5e0!3m2!1sen!2seg!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(90%)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Rival Gym Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
