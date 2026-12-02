"use client";

export default function ProjectVideo({ className, ...props }) {
  return (
    <video
      {...props}
      className={className}
      onLoadedMetadata={(event) => {
        event.currentTarget.playbackRate = 1.25;
        props.onLoadedMetadata?.(event);
      }}
    />
  );
}
