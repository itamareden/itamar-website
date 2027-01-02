"use client";

import MuxPlayer from "@mux/mux-player-react/lazy";
import Image from "next/image";
import { useRef, useState, type ComponentRef } from "react";
import imageLoader from "@/lib/image-loader";
import { clearPosition, getPosition, savePosition } from "../_lib/resume";
import styles from "../practice.module.css";
import { SkipIcon } from "./SkipIcon";

type VideoPlayerProps = {
  playbackId: string;
  title: string;
  thumbnailTime?: number; // the second whose frame is the cover picture
  cover?: string; // that frame saved on our site, which shows at once
  labels: { back: string; forward: string };
};

const SKIP_SECONDS = 10;

/*
 * A video streamed by Mux: quality adapts to the viewer's connection, and
 * the player has speed and fullscreen, but no download button.
 *
 * The lazy version only loads the player's code when the video scrolls
 * near the screen, so a page with two videos still opens quickly.
 */
export function VideoPlayer({ playbackId, title, thumbnailTime, cover, labels }: VideoPlayerProps) {
  // The player element itself, to read and set its position.
  const playerRef = useRef<ComponentRef<typeof MuxPlayer>>(null);
  const positionKey = `video:${playbackId}`;
  // One size for both the picture under the player and the player's own
  // cover, so it is downloaded once.
  const poster = cover && imageLoader({ src: cover, width: 1200 });
  // The title bar shows until the video first plays.
  const [started, setStarted] = useState(false);
  // Shown in the corner once the player knows it (e.g. "4:12").
  const [duration, setDuration] = useState<string | null>(null);

  function skip(seconds: number) {
    const player = playerRef.current;
    if (player) player.currentTime = Math.max(player.currentTime + seconds, 0);
  }

  return (
    <div className={styles.videoBlock}>
      <div className={styles.video}>
        {/* Seen through the player until its code has loaded. */}
        {poster && !started && <Image src={poster} alt="" fill unoptimized loading="eager" className={styles.videoCover} />}
        <MuxPlayer
          ref={playerRef}
          playbackId={playbackId}
          thumbnailTime={thumbnailTime}
          poster={poster}
          streamType="on-demand"
          title={title}
          metadata={{ video_title: title }}
          accentColor="#eaa178" /* the clay --color-accent; the player can't read CSS variables */
          forwardSeekOffset={SKIP_SECONDS}
          backwardSeekOffset={SKIP_SECONDS}
          disableCookies /* anonymous viewing statistics, without cookies */
          style={{
            position: "relative", // above the picture
            aspectRatio: "16 / 9",
            inlineSize: "100%",
            ...(poster && !started && { "--media-background-color": "transparent" }),
          }}
          // Continue where they stopped last time (unless it was the very start or end).
          onLoadedMetadata={() => {
            const player = playerRef.current;
            if (player && Number.isFinite(player.duration)) setDuration(formatTime(player.duration));
            const saved = getPosition(positionKey);
            if (player && saved > 5 && saved < player.duration - 5) player.currentTime = saved;
          }}
          onTimeUpdate={() => {
            if (playerRef.current) savePosition(positionKey, playerRef.current.currentTime);
          }}
          onPlay={() => setStarted(true)}
          onEnded={() => clearPosition(positionKey)}
        />
        {!started && (
          <span className={styles.videoBar} aria-hidden="true">
            <Image src="/images/challenge/portrait.jpg" alt="" width={80} height={80} className={styles.videoAvatar} />
            <span className={styles.videoTitle}>{title}</span>
          </span>
        )}
        {!started && duration && (
          <span className={styles.videoDuration} dir="ltr" aria-hidden="true">
            {duration}
          </span>
        )}
      </div>

      {/*
        Mux's own ±10 s buttons only appear when the player is at least
        470px wide, so phones never get them. These show below the video on
        narrow screens instead (hidden on wider ones, see practice.module.css).
      */}
      <div className={styles.videoSkips} dir="ltr">
        <button type="button" className={styles.skip} onClick={() => skip(-SKIP_SECONDS)} aria-label={labels.back}>
          <SkipIcon direction="back" />
        </button>
        <button type="button" className={styles.skip} onClick={() => skip(SKIP_SECONDS)} aria-label={labels.forward}>
          <SkipIcon direction="forward" />
        </button>
      </div>
    </div>
  );
}

// 252.4 seconds → "4:12".
function formatTime(seconds: number) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
