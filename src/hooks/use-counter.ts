
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';

export function useCounter(endValue: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const animationFrameRef = useRef<number>();
  const intervalRef = useRef<NodeJS.Timeout>();

  const startTicking = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCount(prevCount => {
        const randomIncrement = Math.random() * (endValue * 0.0001);
        return prevCount + randomIncrement;
      });
    }, 1500 + Math.random() * 1000);
  }, [endValue]);

  useEffect(() => {
    if (inView) {
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const current = Math.min((progress / duration) * endValue, endValue);
        setCount(current);
  
        if (progress < duration) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          setCount(endValue);
          startTicking();
        }
      };
      animationFrameRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
        }
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    }
  }, [inView, endValue, duration, startTicking]);

  return count;
}
