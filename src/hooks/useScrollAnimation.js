import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = (ref, animationType = 'fade-up', options = {}) => {
  useEffect(() => {
    if (!ref.current) return;

    let tween;
    const el = ref.current;

    const commonOptions = {
      scrollTrigger: {
        trigger: el,
        start: options.start || 'top 85%',
        end: options.end || 'bottom 20%',
        toggleActions: options.toggleActions || 'play none none reverse',
        markers: false,
      },
      duration: options.duration || 1,
      ease: options.ease || 'power3.out',
    };

    switch (animationType) {
      case 'fade-up':
        tween = gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, ...commonOptions }
        );
        break;
      case 'fade-in':
        tween = gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, ...commonOptions }
        );
        break;
      case 'scale-up':
        tween = gsap.fromTo(
          el,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, ...commonOptions }
        );
        break;
      default:
        tween = gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, ...commonOptions }
        );
    }

    return () => {
      if (tween) tween.kill();
      ScrollTrigger.refresh();
    };
  }, [ref, animationType, options]);
};
