import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import WAVES from 'vanta/dist/vanta.waves.min';
import { motion, AnimatePresence } from 'framer-motion';

const IntroScreen = ({ onFinish }) => {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!vantaEffect) {
      const effect = WAVES({
        el: vantaRef.current,
        THREE,
        mouseControls: false,
        touchControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        color: 	0xe3f2fd,
        shininess: 90.0,
        waveHeight: 20,
        waveSpeed: 0.8,
      });
      setVantaEffect(effect);
    }

    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(() => {
        onFinish();
      }, 1000);
    }, 4000);

    return () => {
      if (vantaEffect) vantaEffect.destroy();
      clearTimeout(timer);
    };
  }, [vantaEffect, onFinish]);

  return (
    <div ref={vantaRef} style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Floating Circles */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden', zIndex: 1 }}>
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: Math.random() * 100 + 100,
              x: Math.random() * window.innerWidth,
              opacity: 0.2 + Math.random() * 0.3,
              scale: 0.5 + Math.random(),
            }}
            animate={{
              y: -100,
              opacity: 0,
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 2,
            }}
            style={{
              position: 'absolute',
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.4), transparent)',
              filter: 'blur(8px)',
            }}
          />
        ))}
      </div>

      {/* Main Intro Text */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'black',
              fontSize: '2.8rem',
              fontWeight: 'bold',
              flexDirection: 'column',
              textAlign: 'center',
              zIndex: 10,
              position: 'relative',
              backdropFilter: 'blur(2px)',
            }}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              ASTER Multispeciality Hospital
            </motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 2, delay: 1 }}
              style={{
                fontSize: '1.5rem',
                marginTop: '1rem',
                background: 'linear-gradient(45deg, #a3f1ff, #f3e5f5)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Caring for Life. Every Day.
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntroScreen;
