// src/animations/hooks/useAnimationManager.js

import { useEffect } from "react";
import animationManager from "../animations/manager/animationManager";

export default function useAnimationManager(name, timeline) {

    useEffect(() => {

        if (!timeline) return;

        animationManager.register(name, timeline);

        return () => {

            animationManager.unregister(name);

            timeline.kill?.();

        };

    }, [name, timeline]);

}