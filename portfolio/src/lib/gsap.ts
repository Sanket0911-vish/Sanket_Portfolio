// ------------------------------------------------------------------
// GSAP SETUP & EASING CONSTANTS
// Central registration of plugins and shared animation presets so
// components stay declarative and animation logic stays separated.
// ------------------------------------------------------------------
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins exactly once at module load.
gsap.registerPlugin(ScrollTrigger)

// Shared preset easings & durations used across the site for a
// consistent, cinematic feel.
export const EASE = {
  power2: 'power2.out',
  power3: 'power3.out',
  power4: 'power4.out',
  expo: 'expo.out',
  smooth: 'power2.inOut',
}

export const DURATION = {
  fast: 0.6,
  base: 0.9,
  slow: 1.4,
}

export { gsap, ScrollTrigger }
