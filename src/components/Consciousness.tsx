import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import GlassCard from './GlassCard';

function DecryptText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayText, setDisplayText] = useState('');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';

  useEffect(() => {
    let iteration = 0;
    let interval: ReturnType<typeof setInterval> | null = null;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((_, index) => (index < iteration ? text[index] : chars[Math.floor(Math.random() * chars.length)]))
            .join('')
        );

        if (iteration >= text.length && interval) {
          clearInterval(interval);
          interval = null;
        }
        iteration += 1 / 2;
      }, 24);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay]);

  return <span>{displayText}</span>;
}

export default function Consciousness() {
  return (
    <section className="system-core-scope relative py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 space-y-8 md:space-y-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <GlassCard className="w-full p-10 md:p-14 border-white/5 bg-white/[0.01] backdrop-blur-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lumin-red/20 to-transparent" />
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="system-core-label text-lumin-red block">[ SYSTEM_CORE // 01 ]</span>
                <h2 className="system-core-title text-white">
                  Curiosity is the <span className="system-core-accent text-lumin-red">primary engine.</span>
                </h2>
              </div>
              <div className="system-core-grid grid md:grid-cols-2 gap-10 text-white/55">
                <p className="system-core-copy">
                  <DecryptText
                    text="I am obsessed with the underlying structures of digital systems. How data flows, how patterns emerge, and how we can shape these invisible forces into immersive experiences."
                    delay={250}
                  />
                </p>
                <p className="system-core-copy">
                  <DecryptText
                    text="My work is a continuous experiment in merging intelligent data science with high-fidelity interface engineering. Building atmospheres, not just interfaces."
                    delay={700}
                  />
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <GlassCard className="w-full p-10 md:p-14 border-white/5 bg-white/[0.01] backdrop-blur-2xl relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lumin-red/20 to-transparent" />
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="system-core-label text-lumin-red block">[ SYSTEM_CORE // 02 ]</span>
                <h2 className="system-core-title text-white">
                  Obsession with <span className="system-core-accent text-lumin-red">precision.</span>
                </h2>
              </div>
              <div className="system-core-grid grid md:grid-cols-2 gap-10 text-white/55">
                <p className="system-core-copy">
                  <DecryptText
                    text="Every pixel, every frame, and every interaction is a deliberate choice. We do not just build software; we engineer digital environments that breathe and react."
                    delay={250}
                  />
                </p>
                <p className="system-core-copy">
                  <DecryptText
                    text="The future belongs to those who can bridge the gap between complex logic and human emotion. This is the forge where that bridge is built."
                    delay={700}
                  />
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
