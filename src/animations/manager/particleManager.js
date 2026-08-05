// src/animations/manager/particleManager.js

import { gsap } from "../config/gsapConig";
import { particlePresets } from "../config/particlePresets";

class ParticleManager {
  constructor() {
    this.currentMode = "asta";

    this.container = null;

    this.particles = [];

    this.isRunning = false;
  }

  // --------------------------------
  // INITIALIZE
  // --------------------------------

  initialize(container) {
    if (!container) {
      console.warn(
        "ParticleManager: container not found"
      );

      return;
    }

    this.container = container;

    this.createParticles();

    this.isRunning = true;
  }

  // --------------------------------
  // GET PRESET
  // --------------------------------

  getPreset() {
    return particlePresets[this.currentMode];
  }

  // --------------------------------
  // RANDOM VALUE
  // --------------------------------

  random(min, max) {
    return Math.random() * (max - min) + min;
  }

  // --------------------------------
  // RANDOM ARRAY ITEM
  // --------------------------------

  randomItem(array) {
    return array[
      Math.floor(Math.random() * array.length)
    ];
  }

  // --------------------------------
  // CREATE PARTICLES
  // --------------------------------

  createParticles() {
    if (!this.container) return;

    const preset = this.getPreset();

    this.destroyParticles();

    for (
      let i = 0;
      i < preset.count;
      i++
    ) {
      const particle =
        document.createElement("span");

      particle.className =
        "absolute pointer-events-none";

      this.container.appendChild(particle);

      this.particles.push(particle);

      this.animateParticle(
        particle,
        preset
      );
    }
  }

  // --------------------------------
  // STYLE PARTICLE
  // --------------------------------

  styleParticle(particle, preset) {
    const size = this.random(
      preset.size.min,
      preset.size.max
    );

    const opacity = this.random(
      preset.opacity.min,
      preset.opacity.max
    );

    const color =
      this.randomItem(preset.colors);

    particle.style.width = `${size}px`;

    particle.style.height = `${size}px`;

    particle.style.background = color;

    particle.style.opacity = opacity;

    // Asta → glowing sparks
    if (
      this.currentMode === "asta"
    ) {
      particle.style.borderRadius =
        "50%";
    }

    // Yuno → leaf shape
    if (
      this.currentMode === "yuno"
    ) {
      particle.style.borderRadius =
        "100% 0 100% 0";

      particle.style.transform =
        "rotate(45deg)";
    }

    if (preset.glow) {
      particle.style.boxShadow =
        `0 0 10px ${color}`;
    }
  }

  // --------------------------------
  // ANIMATE PARTICLE
  // --------------------------------

  animateParticle(
    particle,
    preset
  ) {
    this.styleParticle(
      particle,
      preset
    );

    const startX =
      Math.random() *
      window.innerWidth;

    const startY =
      window.innerHeight +
      30;

    gsap.set(particle, {
      x: startX,
      y: startY,
      opacity: 0,
    });

    // --------------------------------
    // ASTA
    // --------------------------------

    if (
      this.currentMode === "asta"
    ) {
      gsap.to(particle, {
        x: `+=${this.random(
          -preset.movement.x,
          preset.movement.x
        )}`,

        y: `-=${this.random(
          preset.movement.y * 0.7,
          preset.movement.y
        )}`,

        opacity: 0,

        duration: this.random(
          preset.duration.min,
          preset.duration.max
        ),

        delay: Math.random() * 2,

        repeat: -1,

        ease: "none",

        onRepeat: () => {
          gsap.set(particle, {
            x:
              Math.random() *
              window.innerWidth,

            y:
              window.innerHeight + 30,

            opacity:
              this.random(
                preset.opacity.min,
                preset.opacity.max
              ),
          });

          this.styleParticle(
            particle,
            preset
          );
        },
      });

      return;
    }

    // --------------------------------
    // YUNO
    // --------------------------------

    if (
      this.currentMode === "yuno"
    ) {
      gsap.to(particle, {
        x: `+=${this.random(
          -preset.movement.x,
          preset.movement.x
        )}`,

        y: `-=${this.random(
          preset.movement.y * 0.5,
          preset.movement.y
        )}`,

        rotation: this.random(
          -180,
          180
        ),

        opacity: 0,

        duration: this.random(
          preset.duration.min,
          preset.duration.max
        ),

        delay: Math.random() * 3,

        repeat: -1,

        ease: "sine.inOut",

        onRepeat: () => {
          gsap.set(particle, {
            x:
              Math.random() *
              window.innerWidth,

            y:
              window.innerHeight + 30,

            opacity:
              this.random(
                preset.opacity.min,
                preset.opacity.max
              ),
          });

          this.styleParticle(
            particle,
            preset
          );
        },
      });
    }
  }

  // --------------------------------
  // CHANGE MODE
  // --------------------------------

  changeMode(mode) {
    if (!particlePresets[mode]) {
      console.warn(
        `ParticleManager: Unknown mode "${mode}"`
      );

      return;
    }

    if (
      mode === this.currentMode
    ) {
      return;
    }

    this.currentMode = mode;

    this.refresh();
  }

  // --------------------------------
  // REFRESH
  // --------------------------------

  refresh() {
    if (!this.container) return;

    this.createParticles();
  }

  // --------------------------------
  // PAUSE
  // --------------------------------

  pause() {
    this.particles.forEach(
      (particle) => {
        gsap.killTweensOf(
          particle
        );
      }
    );

    this.isRunning = false;
  }

  // --------------------------------
  // RESUME
  // --------------------------------

  resume() {
    if (!this.container) return;

    this.isRunning = true;

    this.particles.forEach(
      (particle) => {
        this.animateParticle(
          particle,
          this.getPreset()
        );
      }
    );
  }

  // --------------------------------
  // DESTROY PARTICLES
  // --------------------------------

  destroyParticles() {
    this.particles.forEach(
      (particle) => {
        gsap.killTweensOf(
          particle
        );

        particle.remove();
      }
    );

    this.particles = [];
  }

  // --------------------------------
  // DESTROY MANAGER
  // --------------------------------

  destroy() {
    this.destroyParticles();

    this.container = null;

    this.isRunning = false;
  }
}

export default new ParticleManager();