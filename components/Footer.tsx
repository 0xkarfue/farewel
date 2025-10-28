"use client"
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-gray-900 text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="mb-4 text-yellow-400">Class of 2025</h3>
            <p className="mb-6 text-gray-400 max-w-2xl mx-auto">
              As we close this chapter and open new ones, let's remember that endings are just beginnings in disguise.
              Here's to all the memories we've made and all the adventures yet to come.
            </p>

            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="text-gray-400">Made with</span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <Heart className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </motion.div>
              <span className="text-gray-400">for an unforgettable batch</span>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-500">
                © 2025 The Farewell. All memories preserved forever.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
