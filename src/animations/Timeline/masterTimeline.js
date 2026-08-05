// src/animations/manager/masterTimeline.js

import { gsap } from "../config/gsapConig";

class MasterTimeline {

    constructor() {

        this.timeline = gsap.timeline({
            paused: true,
        });

    }

    clear() {
        this.timeline.clear();
    }

    add(animation, position = ">") {

        this.timeline.add(animation, position);

    }

    play() {

        this.timeline.play();

    }

    pause() {

        this.timeline.pause();

    }

    resume() {

        this.timeline.resume();

    }

    restart() {

        this.timeline.restart();

    }

    kill() {

        this.timeline.kill();

    }

}

export default new MasterTimeline();