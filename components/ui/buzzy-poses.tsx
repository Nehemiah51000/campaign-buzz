/**
 * Buzzy's poses: the file names and the pixel size of each picture.
 * The pictures live in public/buzzy/. When you add a pose, add its file there
 * and its name and size here. A test checks both.
 *
 * Most poses share one canvas (312 x 380) so Buzzy keeps the same size when
 * the pose changes. "peek" is cut by the screen edge on purpose, so it is
 * narrower and must sit flush with the left edge of the screen.
 */
export const BUZZY_POSES = [
  'wave',
  'peek',
  'think',
  'carry-honey',
  'point',
  'cheer',
  'sad',
  'half-smile',
  'smile',
  'nap',
  'compass',
  'coin',
] as const;

export type BuzzyPose = (typeof BUZZY_POSES)[number];

/** Height of the shared canvas, in pixels. */
export const BUZZY_CANVAS_HEIGHT = 380;

export const BUZZY_SIZES: Record<BuzzyPose, { width: number; height: number }> = {
  wave: { width: 312, height: 380 },
  peek: { width: 218, height: 388 },
  think: { width: 312, height: 380 },
  'carry-honey': { width: 312, height: 380 },
  point: { width: 312, height: 380 },
  cheer: { width: 312, height: 380 },
  sad: { width: 312, height: 380 },
  'half-smile': { width: 312, height: 380 },
  smile: { width: 312, height: 380 },
  nap: { width: 312, height: 380 },
  compass: { width: 312, height: 380 },
  coin: { width: 312, height: 380 },
};
