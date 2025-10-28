"use client";

import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const arr = Array.from({ length: 20 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    }));
    setPositions(arr);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-yellow-50 to-yellow-100">
      
      <div className="absolute inset-0 overflow-hidden">
        {positions.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-20"
            initial={{ x: p.x, y: p.y }}
            animate={{
              y: [p.y, Math.random() * window.innerHeight],
              x: [p.x, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
      
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex justify-center mb-8"
          >
            <div className="bg-yellow-400 p-6 rounded-full shadow-2xl">
              <GraduationCap className="w-16 h-16 md:w-20 md:h-20 text-white" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-gray-900 text-5xl font-bold"
          >
            The Farewell
          </motion.h1>


          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block mb-8"
          >
            <span className="px-6 py-2 bg-yellow-400 text-white rounded-full shadow-lg">
              Class of 2025
            </span>
          </motion.div>


          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-12 text-gray-700 max-w-2xl mx-auto"
          >
            A celebration of memories, friendships, and the incredible journey we've shared together.
            Join us as we bid farewell to an unforgettable chapter of our lives.
          </motion.p>


          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
          >
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-yellow-200 hover:border-yellow-400 transition-colors">
              <Calendar className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
              <p className="text-gray-600 mb-1">Date & Time</p>
              <p className="text-gray-900">March 15, 2025 | 6:00 PM</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-yellow-200 hover:border-yellow-400 transition-colors">
              <MapPin className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
              <p className="text-gray-600 mb-1">Venue</p>
              <p className="text-gray-900">School Auditorium</p>
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12"
          >
            <button className="px-8 py-4 bg-yellow-400 text-white rounded-full shadow-xl hover:bg-yellow-500 hover:shadow-2xl transform hover:scale-105 transition-all">
              Explore the Journey
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 1.5, delay: 1.2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-yellow-400 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}