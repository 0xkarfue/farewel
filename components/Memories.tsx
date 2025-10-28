"use client"

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
// import { ImageWithFallback } from './figma/ImageWithFallback';
import { ImageWithFallback } from './figma/ImageWitFallback';
import { Heart, Star, Users, Trophy } from 'lucide-react';

const memoryCards = [
  {
    icon: Users,
    title: 'Friendships Forever',
    description: 'The bonds we created will last a lifetime',
    color: 'bg-yellow-100',
  },
  {
    icon: Trophy,
    title: 'Achievements',
    description: 'Countless victories and milestones together',
    color: 'bg-yellow-200',
  },
  {
    icon: Heart,
    title: 'Cherished Moments',
    description: 'Every laugh, every tear, every memory',
    color: 'bg-yellow-100',
  },
  {
    icon: Star,
    title: 'Bright Futures',
    description: 'Ready to shine in our own unique ways',
    color: 'bg-yellow-200',
  },
];

export function Memories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-gray-900">Our Journey Together</h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6 rounded-full" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            From the first day we walked through these halls to the moment we walk across the stage,
            every memory has shaped who we are today.
          </p>
        </motion.div>

        {/* Memory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {memoryCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl shadow-lg border-2 border-yellow-100 hover:border-yellow-400 transition-all"
              >
                <div className={`${card.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <Icon className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="mb-2 text-center text-gray-900">{card.title}</h3>
                <p className="text-center text-gray-600">{card.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative overflow-hidden rounded-2xl shadow-xl group"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1660485345088-c398363c1f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NjE2MjY5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Graduation celebration"
              className="w-full h-64 object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/70 to-transparent flex items-end p-6">
              <p className="text-white">Celebration Day</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative overflow-hidden rounded-2xl shadow-xl group"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1594686900103-3c9698dbb31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb24lMjBjYXBzfGVufDF8fHx8MTc2MTYyNjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Students with graduation caps"
              className="w-full h-64 object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/70 to-transparent flex items-end p-6">
              <p className="text-white">Together We Rise</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative overflow-hidden rounded-2xl shadow-xl group"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1709573360362-3fbaf0bcf381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBtZW1vcmllcyUyMGZyaWVuZHN8ZW58MXx8fHwxNzYxNjI2OTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="School friends memories"
              className="w-full h-64 object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/70 to-transparent flex items-end p-6">
              <p className="text-white">Unforgettable Bonds</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
