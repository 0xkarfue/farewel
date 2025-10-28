"use client"

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Clock, Music, Camera, Cake, Mic, Sparkles } from 'lucide-react';

const schedule = [
  {
    time: '6:00 PM',
    title: 'Welcome & Registration',
    description: 'Arrive and check-in at the venue',
    icon: Clock,
  },
  {
    time: '6:30 PM',
    title: 'Opening Ceremony',
    description: 'Welcome speech and opening performance',
    icon: Sparkles,
  },
  {
    time: '7:00 PM',
    title: 'Cultural Performances',
    description: 'Dances, songs, and special performances',
    icon: Music,
  },
  {
    time: '8:00 PM',
    title: 'Memory Lane',
    description: 'Photo slideshow and video montage',
    icon: Camera,
  },
  {
    time: '8:30 PM',
    title: 'Speeches & Awards',
    description: 'Farewell speeches and recognition',
    icon: Mic,
  },
  {
    time: '9:00 PM',
    title: 'Dinner & Celebration',
    description: 'Enjoy food and celebrate together',
    icon: Cake,
  },
];

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-br from-yellow-50 to-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-gray-900">Event Schedule</h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6 rounded-full" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            A carefully planned evening filled with emotions, entertainment, and celebration
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line - Hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-yellow-200 rounded-full" />

          <div className="space-y-12">
            {schedule.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content Card */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="bg-white p-6 rounded-2xl shadow-lg border-2 border-yellow-100 hover:border-yellow-400 transition-all"
                      >
                        <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                          <div className="bg-yellow-400 p-2 rounded-lg">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                            {item.time}
                          </span>
                        </div>
                        <h3 className="mb-2 text-gray-900">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </motion.div>
                    </div>

                    {/* Center Icon - Only visible on desktop */}
                    <div className="hidden md:flex w-2/12 justify-center relative z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                        className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                    </div>

                    {/* Spacer for desktop */}
                    <div className="hidden md:block w-5/12" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
