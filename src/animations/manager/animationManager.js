// src/animations/manager/animationManager.js

import masterTimeline from "./masterTimeline";

class AnimationManager {

    constructor() {

        this.animations = new Map();

    }

    register(name, timeline) {

        this.animations.set(name, timeline);

    }

    unregister(name) {

        this.animations.delete(name);

    }

    play(name) {

        const animation = this.animations.get(name);

        animation?.play();

    }

    restart(name) {

        const animation = this.animations.get(name);

        animation?.restart();

    }

    stop(name) {

        const animation = this.animations.get(name);

        animation?.pause();

    }

    playAll() {

        this.animations.forEach(animation => animation.play());

    }

    stopAll() {

        this.animations.forEach(animation => animation.pause());

    }

    master() {

        return masterTimeline;

    }

}

export default new AnimationManager();