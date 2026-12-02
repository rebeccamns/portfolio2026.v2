"use client";
import { useEffect, useRef, useState } from "react";

export default function ProjectVideo({ className, autoPlay = false, controls = false, observeVisibility = false, ...props }) {
  const videoRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(null);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion === null) return;
    if (prefersReducedMotion || !autoPlay) {
      video.pause();
      return;
    }
    if (!observeVisibility) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.1 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlay, observeVisibility, prefersReducedMotion]);

  return (
    <video
      {...props}
      ref={videoRef}
      className={className}
      autoPlay={autoPlay && prefersReducedMotion === false}
      controls={controls || prefersReducedMotion === true}
      preload={props.preload || "metadata"}
      onLoadedMetadata={(event) => props.onLoadedMetadata?.(event)}
    />
  );
}
