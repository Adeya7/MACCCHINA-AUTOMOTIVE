"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { VehiclePhoto } from "@/app/dashboard/DashboardDataProvider";
import { isValid360FrameCount } from "@/data/vehicle-categories";
import styles from "./VehicleImageViewer.module.css";

type VehicleImageViewerProps = {
  photos: VehiclePhoto[];
  vehicleName: string;
  className?: string;
};

function orderedPhotos(photos: VehiclePhoto[]) {
  return [...photos].sort((a, b) => a.displayOrder - b.displayOrder || a.originalFilename.localeCompare(b.originalFilename));
}

function findValidSequence(photos: VehiclePhoto[]) {
  const sequences = new Map<string, VehiclePhoto[]>();
  for (const photo of photos) {
    if (photo.category !== "360 exterior" || !photo.sequenceId) continue;
    sequences.set(photo.sequenceId, [...(sequences.get(photo.sequenceId) ?? []), photo]);
  }
  for (const frames of sequences.values()) {
    const framesByNumber = [...frames].sort((a, b) => (a.frameNumber ?? 0) - (b.frameNumber ?? 0));
    if (isValid360FrameCount(framesByNumber.length) && framesByNumber.every((photo, index) => photo.frameNumber === index + 1 && Boolean(photo.url))) {
      return framesByNumber;
    }
  }
  return null;
}

function ViewerPhoto({ photo, vehicleName, has360 }: { photo: VehiclePhoto; vehicleName: string; has360: boolean }) {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const localPreview = photo.url.startsWith("data:") || photo.url.startsWith("blob:");

  if (failed) return <span className={styles.photoError} role="img" aria-label={`Photograph unavailable for ${vehicleName}`}>This photograph could not be loaded.</span>;
  return <>
    {loading && <span className={styles.photoLoading} role="status">Loading photograph…</span>}
    <Image src={photo.url} alt={`${has360 ? "360-degree exterior frame" : photo.category} for ${vehicleName}${photo.url.startsWith("/images/demo/") ? ", illustrative demonstration photo" : ""}`} fill sizes="(max-width: 700px) 100vw, 700px" unoptimized={localPreview} draggable={false} priority onLoad={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true); }} />
  </>;
}

export default function VehicleImageViewer({ photos, vehicleName, className }: VehicleImageViewerProps) {
  const sequence = useMemo(() => findValidSequence(photos), [photos]);
  const gallery = useMemo(() => orderedPhotos(photos.filter((photo) => photo.category !== "360 exterior")), [photos]);
  const standardGallery = sequence ? (gallery.length ? gallery : sequence) : orderedPhotos(photos);
  const [view, setView] = useState<"360" | "gallery">("360");
  const has360 = Boolean(sequence) && view === "360";
  const frames = has360 ? sequence! : standardGallery;
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; x: number; distance: number } | null>(null);
  const foundIndex = frames.findIndex((photo) => photo.id === activePhotoId);
  const index = foundIndex >= 0 ? foundIndex : 0;

  useEffect(() => {
    function updateFullscreen() {
      setFullscreen(document.fullscreenElement === stageRef.current);
    }
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  function moveFrame(direction: -1 | 1) {
    const nextIndex = (index + direction + frames.length) % frames.length;
    setActivePhotoId(frames[nextIndex].id);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!has360) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, distance: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!has360 || !drag || drag.pointerId !== event.pointerId) return;
    drag.distance += event.clientX - drag.x;
    drag.x = event.clientX;
    if (Math.abs(drag.distance) >= 18) {
      const steps = Math.trunc(drag.distance / 18);
      const nextIndex = (index - steps % frames.length + frames.length) % frames.length;
      setActivePhotoId(frames[nextIndex].id);
      drag.distance -= steps * 18;
    }
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void stageRef.current?.requestFullscreen?.();
    }
  }

  if (!frames.length) {
    return <div className={`${styles.empty} ${className ?? ""}`}><span>No vehicle photographs available in this demonstration.</span></div>;
  }

  const current = frames[index] ?? frames[0];

  return <div className={`${styles.viewer} ${className ?? ""}`}>
    {sequence && <div className={styles.viewModes} role="group" aria-label="Vehicle photo view"><button type="button" aria-pressed={view === "360"} onClick={() => { setView("360"); setActivePhotoId(null); }}>360° exterior</button><button type="button" aria-pressed={view === "gallery"} onClick={() => { setView("gallery"); setActivePhotoId(null); }}>Photo gallery</button></div>}
    <div ref={stageRef} className={`${styles.stage} ${fullscreen ? styles.fullscreen : ""}`} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }} onKeyDown={(event) => { if (event.key === "ArrowLeft") moveFrame(-1); if (event.key === "ArrowRight") moveFrame(1); }} tabIndex={has360 ? 0 : -1} aria-label={has360 ? `Interactive 360-degree exterior viewer for ${vehicleName}. Drag horizontally or use the arrow keys.` : `Photo gallery for ${vehicleName}`}>
      <ViewerPhoto key={current.id} photo={current} vehicleName={vehicleName} has360={has360} />
      {current.url.startsWith("/images/demo/") && <span className={styles.demoLabel}>ILLUSTRATIVE DEMO PHOTO</span>}
      <div className={styles.controls}>
        <button type="button" onClick={() => moveFrame(-1)} aria-label={has360 ? "Rotate vehicle left" : "Previous photo"}>‹</button>
        <span>{has360 ? `${String(index + 1).padStart(2, "0")} / ${frames.length} · 360°` : `${index + 1} / ${frames.length}`}</span>
        <button type="button" onClick={() => moveFrame(1)} aria-label={has360 ? "Rotate vehicle right" : "Next photo"}>›</button>
        <button type="button" className={styles.fullscreenButton} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "View fullscreen"}>⛶</button>
      </div>
    </div>
    <div className={styles.viewerHint} aria-live="polite"><strong>{has360 ? "360° exterior view" : "Photo gallery"}</strong><span>{has360 ? "Drag left or right, or use the controls to rotate." : photos.some((photo) => photo.category === "360 exterior") && !sequence ? "The 360° sequence is incomplete. Frames are shown as still photographs." : sequence ? "Browse the standard exterior, interior and detail photographs." : "Browse available vehicle photographs."}</span></div>
    {!has360 && frames.length > 1 && <div className={styles.thumbnails} aria-label="Choose a vehicle photograph">{frames.map((photo, photoIndex) => <button type="button" key={photo.id} onClick={() => setActivePhotoId(photo.id)} aria-label={`Show photo ${photoIndex + 1}: ${photo.category}`} aria-pressed={index === photoIndex}><Image src={photo.url} alt="" fill sizes="72px" unoptimized={photo.url.startsWith("data:") || photo.url.startsWith("blob:")} /></button>)}</div>}
  </div>;
}
