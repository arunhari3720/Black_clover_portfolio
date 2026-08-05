
// src/animations/manager/cursorManager.js

import { gsap, ScrollTrigger } from "../config/gsapConig";

class CursorManager {
  constructor() {
    this.cursor = null;
    this.follower = null;

    this.mouse = {
      x: 0,
      y: 0,
    };

    this.followerPosition = {
      x: 0,
      y: 0,
    };

    this.animationFrame = null;

    this.isEnabled = true;

    this.handleMouseMove =
      this.handleMouseMove.bind(this);

    this.handleMouseEnter =
      this.handleMouseEnter.bind(this);

    this.handleMouseLeave =
      this.handleMouseLeave.bind(this);
  }
refresh() {
  ScrollTrigger.refresh();
}
  // --------------------------------
  // INITIALIZE
  // --------------------------------

  initialize(cursor, follower) {
    if (!cursor || !follower) {
      console.warn(
        "CursorManager: elements not found"
      );

      return;
    }

    this.cursor = cursor;
    this.follower = follower;

    window.addEventListener(
      "mousemove",
      this.handleMouseMove
    );

    this.addInteractiveListeners();

    this.animateFollower();
  }

  // --------------------------------
  // MOUSE MOVE
  // --------------------------------

  handleMouseMove(event) {
    if (!this.isEnabled) return;

    this.mouse.x = event.clientX;
    this.mouse.y = event.clientY;

    if (!this.cursor) return;

    gsap.to(this.cursor, {
      x: this.mouse.x,
      y: this.mouse.y,
      duration: 0.08,
      ease: "power2.out",
      overwrite: true,
    });
  }

  // --------------------------------
  // FOLLOWER ANIMATION
  // --------------------------------

  animateFollower() {
    if (!this.follower || !this.isEnabled) {
      return;
    }

    this.followerPosition.x +=
      (this.mouse.x -
        this.followerPosition.x) *
      0.12;

    this.followerPosition.y +=
      (this.mouse.y -
        this.followerPosition.y) *
      0.12;

    gsap.set(this.follower, {
      x: this.followerPosition.x,
      y: this.followerPosition.y,
    });

    this.animationFrame =
      requestAnimationFrame(() =>
        this.animateFollower()
      );
  }

  // --------------------------------
  // INTERACTIVE ELEMENTS
  // --------------------------------

  addInteractiveListeners() {
    const elements =
      document.querySelectorAll(
        "a, button, [data-cursor]"
      );

    elements.forEach((element) => {
      element.addEventListener(
        "mouseenter",
        this.handleMouseEnter
      );

      element.addEventListener(
        "mouseleave",
        this.handleMouseLeave
      );
    });
  }

  // --------------------------------
  // HOVER ENTER
  // --------------------------------

  handleMouseEnter() {
    if (!this.follower) return;

    gsap.to(this.follower, {
      scale: 1.8,
      duration: 0.3,
      ease: "power2.out",
    });
  }

  // --------------------------------
  // HOVER LEAVE
  // --------------------------------

  handleMouseLeave() {
    if (!this.follower) return;

    gsap.to(this.follower, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  }

  // --------------------------------
  // ENABLE
  // --------------------------------

  enable() {
    this.isEnabled = true;

    if (this.cursor) {
      this.cursor.style.display = "block";
    }

    if (this.follower) {
      this.follower.style.display = "block";
    }

    this.animateFollower();
  }

  // --------------------------------
  // DISABLE
  // --------------------------------

  disable() {
    this.isEnabled = false;

    if (this.animationFrame) {
      cancelAnimationFrame(
        this.animationFrame
      );

      this.animationFrame = null;
    }

    if (this.cursor) {
      this.cursor.style.display = "none";
    }

    if (this.follower) {
      this.follower.style.display = "none";
    }
  }

  // --------------------------------
  // DESTROY
  // --------------------------------

  destroy() {
    window.removeEventListener(
      "mousemove",
      this.handleMouseMove
    );

    if (this.animationFrame) {
      cancelAnimationFrame(
        this.animationFrame
      );

      this.animationFrame = null;
    }

    this.cursor = null;
    this.follower = null;
  }
}

export default new CursorManager();
