import React from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1737885197946-6d9d79dade89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtdXNpYyUyMHN0dWRpbyUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzAwNDg4NzR8MA&ixlib=rb-4.1.0&q=80&w=1920"
          alt="Modern Music Studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-zinc-500 font-medium tracking-[0.3em] uppercase mb-4 text-sm">By Sway Design</p>
          <h1 className="text-white text-5xl md:text-8xl font-bold tracking-tighter mb-6">
            Sway Musicians
          </h1>
          <div className="w-12 h-[1px] bg-zinc-700 mx-auto mb-6"></div>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light italic">
            Empowering artists through cinematic visuals and strategic resources.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
