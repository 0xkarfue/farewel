"use client"

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, MessageCircle, Share2 } from 'lucide-react';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full"
        />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="mb-6 text-white">Let's Make This Memorable</h2>
          <p className="mb-12 text-white/90 max-w-2xl mx-auto">
            Join us in celebrating the end of an incredible journey and the beginning of exciting new adventures.
            Don't miss this special night!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-yellow-600 rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center gap-2"
            >
              <span>Confirm Attendance</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-yellow-600 text-white rounded-full border-2 border-white shadow-xl hover:bg-yellow-700 transition-all flex items-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              <span>Share Event</span>
            </motion.button>
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl border-2 border-white/30">
              <MessageCircle className="w-8 h-8 text-white mx-auto mb-3" />
              <p className="text-white/90 mb-2">Questions?</p>
              <p className="text-white">Contact Organizing Team</p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl border-2 border-white/30">
              <div className="text-3xl mb-3">👔</div>
              <p className="text-white/90 mb-2">Dress Code</p>
              <p className="text-white">Formal Attire</p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl border-2 border-white/30">
              <div className="text-3xl mb-3">🎁</div>
              <p className="text-white/90 mb-2">Bring</p>
              <p className="text-white">Your Best Memories</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}