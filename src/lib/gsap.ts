import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Standard entrance tween — fade up from 24px below */
export function fadeUp(
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
) {
  return gsap.from(targets, {
    opacity: 0,
    y: 24,
    duration: 0.8,
    ease: 'expo.out',
    ...vars,
  });
}

/** ScrollTrigger preset for section reveals */
export function scrollReveal(
  trigger: string | Element,
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
) {
  return gsap.from(targets, {
    opacity: 0,
    y: 40,
    duration: 1.0,
    ease: 'expo.out',
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      once: true,
    },
    ...vars,
  });
}
