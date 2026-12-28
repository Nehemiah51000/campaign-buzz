/**
 * Buzzy the bee.
 *
 * Decorative: the words on screen always carry the meaning, so the picture has
 * an empty alt text and screen readers skip it. Rules (docs/BUZZY.md): at most
 * one Buzzy per screen, never covering content or a button.
 *
 * `size` is the display height in pixels of the shared canvas, so every pose
 * keeps the same scale. Poses are already compressed, so Next.js image
 * optimisation is switched off (this also lets the app run as a static export).
 */
import Image from 'next/image';
import { BUZZY_CANVAS_HEIGHT, BUZZY_SIZES, type BuzzyPose } from './buzzy-poses';

interface BuzzyProps {
  pose: BuzzyPose;
  size?: number;
  /** Preload the picture. Use only for the main picture of a first screen. */
  priority?: boolean;
  className?: string;
}

export function Buzzy({ pose, size = 160, priority = false, className }: BuzzyProps) {
  const scale = size / BUZZY_CANVAS_HEIGHT;
  const native = BUZZY_SIZES[pose];

  return (
    <Image
      src={`/buzzy/${pose}.webp`}
      alt=""
      width={Math.round(native.width * scale)}
      height={Math.round(native.height * scale)}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
