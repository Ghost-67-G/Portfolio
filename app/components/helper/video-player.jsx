"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

// "2:24" from 144.1 seconds.
function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

// Shows the poster as an optimised, lazily loaded image and creates the <video>
// only when it's clicked, so a video costs a page no more than a picture until
// someone asks for it. The videos have captions burned in, so they work muted.
//
// `video.chapters` ({ title, start, covers }) adds a list under the player that
// jumps to each part and marks the one playing.
function VideoPlayer({ video, sizes, priority = false }) {
  const ref = useRef(null);
  const [initialStart, setInitialStart] = useState(null);
  const [time, setTime] = useState(0);
  const duration = formatTime(video.seconds);

  const play = (seconds) => {
    // Mount the video synchronously so play() still runs inside the click:
    // Safari only allows playback with sound from a user gesture.
    if (initialStart === null) flushSync(() => setInitialStart(seconds));
    const element = ref.current;
    if (!element) return;
    element.currentTime = seconds;
    element.play().catch(() => {});
  };

  const chapters = video.chapters;
  const current = initialStart === null ? -1 : chapters?.findLastIndex((chapter) => chapter.start <= time + 0.5);

  return (
    <div>
      <figure>
        <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-line">
          <Image src={video.poster} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
          {initialStart === null ? (
            <button
              type="button"
              onClick={() => play(0)}
              aria-label={`Play ${video.title} (${duration})`}
              className="group absolute inset-0 flex items-center justify-center [outline-offset:-4px]"
            >
              <span
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-black/75 text-white shadow-lg backdrop-blur-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-active:scale-95"
              >
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor">
                  <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
                </svg>
              </span>
            </button>
          ) : (
            // No background on the video, so the poster stays visible until the first frame arrives.
            // No <track>: the captions are burned into the picture.
            <video
              ref={ref}
              src={initialStart ? `${video.src}#t=${initialStart}` : video.src}
              controls
              playsInline
              preload="auto"
              onTimeUpdate={chapters ? (event) => setTime(event.currentTarget.currentTime) : undefined}
              className="absolute inset-0 h-full w-full"
            >
              <a href={video.src}>Download the video</a>
            </video>
          )}
        </div>
        <figcaption className="mt-3 text-[13px] text-ink-3">
          {video.label} · <span className="tabular-nums">{duration}</span> · narrated, with captions
        </figcaption>
      </figure>

      {chapters && (
        <ol aria-label="Chapters" className="mt-6 divide-y divide-line border-y border-line">
          {chapters.map((chapter, index) => (
            <li key={chapter.title}>
              <button
                type="button"
                onClick={() => play(chapter.start)}
                aria-current={index === current ? "true" : undefined}
                className="group grid w-full grid-cols-[3.25rem_1fr] gap-x-4 py-3.5 text-left transition-colors duration-150 hover:bg-ink/[0.03]"
              >
                <span className="pt-px font-mono text-[13px] tabular-nums text-ink-3 group-aria-[current=true]:text-accent">
                  {formatTime(chapter.start)}
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[15px] font-medium">
                    {index + 1}. {chapter.title}
                    <span
                      aria-hidden="true"
                      className="hidden h-1.5 w-1.5 rounded-full bg-accent group-aria-[current=true]:inline-block"
                    />
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-2">{chapter.covers}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default VideoPlayer;
