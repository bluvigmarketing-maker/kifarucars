"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const VIDEO_SRC = "/videos/kifaru-road-trip.mp4";
const POSTER_SRC = "/videos/kifaru-road-trip-poster.jpg";

// A real drive filmed from the driver's seat, shown like a phone screen
// beside the copy. It plays muted and only while it's on screen; visitors
// who prefer reduced motion get the still frame and a play button instead.
export function RoadTripSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  // Once someone presses play themselves, scrolling away still pauses it,
  // but coming back resumes it even with reduced motion on.
  const userStarted = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(prefersReduced);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!prefersReduced || userStarted.current) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  };

  const start = () => {
    userStarted.current = true;
    videoRef.current?.play().catch(() => {});
  };

  return (
    <section
      aria-labelledby="road-trip-title"
      className="relative overflow-hidden bg-charcoal-950 py-20 text-white sm:py-24"
    >
      {/* Soft burgundy glow behind the phone frame. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-burgundy-700/30 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">On the road</p>
            <h2 id="road-trip-title" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Nairobi to Nanyuki
            </h2>
            <p className="mt-5 text-charcoal-300">
              The drive from Nairobi to Nanyuki, from the driver&apos;s seat of a Kifaru car: smooth tarmac, tall trees on
              either side, and a car you can trust for the long stretch. Upcountry run or weekend getaway, take
              the wheel yourself or sit back with one of our professional chauffeurs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#fleet" size="lg">
                Select A Car
              </Button>
              <Button
                href="#enquiry"
                variant="outline"
                size="lg"
                className="border-gold-400/70 text-white hover:border-gold-300 hover:text-white"
              >
                Plan Your Trip
              </Button>
            </div>
          </div>

          {/* The "road" the phone frame sits on: a dashed centre line that
              keeps scrolling down behind it. */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[320px]">
            <div
              aria-hidden="true"
              className="absolute top-[-24px] bottom-[-24px] left-1/2 w-1.5 lg:top-[-160px] lg:bottom-[-160px] -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,_rgba(212,185,106,0.55)_0_32px,_transparent_32px_64px)] motion-safe:animate-[road-dash_0.9s_linear_infinite]"
            />

            <div className="relative aspect-[476/848] overflow-hidden rounded-[2.25rem] border-2 border-gold-400/70 bg-charcoal-900 shadow-[0_0_60px_-12px_rgba(201,162,39,0.55)] ring-8 ring-charcoal-900 lg:rotate-2">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                aria-label="Driving from Nairobi to Nanyuki along an open, tree-lined highway on a sunny day"
                className="h-full w-full object-cover"
              />

              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-burgundy-400 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-burgundy-400" />
                </span>
                On the road
              </span>

              {reduceMotion && !playing ? (
                <button
                  type="button"
                  onClick={start}
                  aria-label="Play video"
                  className="absolute inset-0 flex items-center justify-center bg-black/25"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-400/80 bg-burgundy-600 text-white shadow-lg">
                    <Play size={26} className="translate-x-0.5" />
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={!muted}
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-burgundy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
