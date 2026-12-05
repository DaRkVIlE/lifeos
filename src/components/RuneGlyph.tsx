import { useId, type SVGProps } from 'react';

export type RuneGlyphName =
  | 'lifeos'
  | 'selam'
  | 'tena'
  | 'bereket'
  | 'menged'
  | 'today'
  | 'schedule'
  | 'goals'
  | 'habits'
  | 'health'
  | 'finance'
  | 'social'
  | 'character'
  | 'reflect'
  | 'academy'
  | 'realm'
  | 'quest'
  | 'journal'
  | 'guild'
  | 'physical'
  | 'mental'
  | 'spiritual'
  | 'financial'
  | 'creative'
  | 'meals'
  | 'rituals'
  | 'sleep'
  | 'exercise'
  | 'work'
  | 'study'
  | 'hydration'
  | 'nutrition'
  | 'task'
  | 'planning';

type GlyphShape =
  | { type: 'path'; d: string; strokeWidth?: number }
  | { type: 'circle'; cx: number; cy: number; r: number; strokeWidth?: number }
  | { type: 'line'; x1: number; y1: number; x2: number; y2: number; strokeWidth?: number }
  | { type: 'polyline'; points: string; strokeWidth?: number }
  | { type: 'rect'; x: number; y: number; width: number; height: number; rx?: number; strokeWidth?: number };

export const RUNE_GLYPHS: Record<RuneGlyphName, { label: string; shapes: GlyphShape[] }> = {
  lifeos: {
    label: 'LifeOS',
    shapes: [
      { type: 'path', d: 'M12 3.25 17.35 5.4 20.75 12 17.35 18.6 12 20.75 6.65 18.6 3.25 12 6.65 5.4 12 3.25Z' },
      { type: 'circle', cx: 12, cy: 12, r: 3.35 },
      { type: 'line', x1: 12, y1: 6.1, x2: 12, y2: 8.25 },
      { type: 'line', x1: 17.9, y1: 12, x2: 15.75, y2: 12 },
      { type: 'line', x1: 12, y1: 17.9, x2: 12, y2: 15.75 },
      { type: 'line', x1: 6.1, y1: 12, x2: 8.25, y2: 12 },
      { type: 'path', d: 'M13.75 6.55c-.9 2.05-3.25 2.75-3.15 5 .05 1.15 1.1 1.85 2.05 2.55.95.75 1.4 1.55.85 3.3' },
    ],
  },
  selam: {
    label: 'Selam',
    shapes: [
      { type: 'circle', cx: 12, cy: 12, r: 8.2 },
      { type: 'circle', cx: 12, cy: 12, r: 2.4 },
      { type: 'path', d: 'M5.6 9.4c3.6-2.2 9.2-2.2 12.8 0' },
      { type: 'path', d: 'M5.6 14.6c3.6 2.2 9.2 2.2 12.8 0' },
      { type: 'path', d: 'M12 3.8v3.1M12 17.1v3.1' },
      { type: 'path', d: 'M3.8 12h3.1M17.1 12h3.1' },
    ],
  },
  tena: {
    label: 'Tena',
    shapes: [
      { type: 'path', d: 'M12 20s-6.6-4.1-6.6-9.3c0-2.2 1.4-3.8 3.5-3.8 1.4 0 2.5.7 3.1 1.9.6-1.2 1.7-1.9 3.1-1.9 2.1 0 3.5 1.6 3.5 3.8C18.6 15.9 12 20 12 20Z' },
      { type: 'polyline', points: '7.2 12 9.5 12 10.8 9.1 13.4 15 14.7 12 16.8 12' },
      { type: 'path', d: 'M12 4.3v2.1' },
    ],
  },
  bereket: {
    label: 'Bereket',
    shapes: [
      { type: 'path', d: 'M6.5 9.2h11l-1.2 10H7.7l-1.2-10Z' },
      { type: 'path', d: 'M8.7 9.2c.4-2.8 1.5-4.2 3.3-4.2s2.9 1.4 3.3 4.2' },
      { type: 'path', d: 'M9 13h6' },
      { type: 'path', d: 'M10 16h4' },
      { type: 'circle', cx: 18.4, cy: 6.4, r: 1.5 },
      { type: 'path', d: 'M17.4 3.8 19.4 9' },
    ],
  },
  menged: {
    label: 'Menged',
    shapes: [
      { type: 'circle', cx: 12, cy: 12, r: 8.5 },
      { type: 'path', d: 'M8.2 16.2 11 8.4l4.8-1.8-2.8 7.8-4.8 1.8Z' },
      { type: 'circle', cx: 12, cy: 12, r: 1.2 },
      { type: 'path', d: 'M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2' },
    ],
  },
  today: {
    label: 'Today',
    shapes: [
      { type: 'rect', x: 5, y: 5, width: 14, height: 14, rx: 3 },
      { type: 'circle', cx: 12, cy: 12, r: 3 },
      { type: 'line', x1: 12, y1: 2.75, x2: 12, y2: 5 },
      { type: 'line', x1: 12, y1: 19, x2: 12, y2: 21.25 },
      { type: 'line', x1: 2.75, y1: 12, x2: 5, y2: 12 },
      { type: 'line', x1: 19, y1: 12, x2: 21.25, y2: 12 },
    ],
  },
  schedule: {
    label: 'Schedule',
    shapes: [
      { type: 'path', d: 'M5 6h14' },
      { type: 'path', d: 'M7 4v4M17 4v4' },
      { type: 'rect', x: 4.5, y: 6, width: 15, height: 14, rx: 2.5 },
      { type: 'circle', cx: 8, cy: 12, r: 0.8, strokeWidth: 2.2 },
      { type: 'path', d: 'M11 12h5.5' },
      { type: 'circle', cx: 8, cy: 16, r: 0.8, strokeWidth: 2.2 },
      { type: 'path', d: 'M11 16h4' },
    ],
  },
  goals: {
    label: 'Goals',
    shapes: [
      { type: 'path', d: 'M4 20 11 5l3.5 7 2-4L20 20' },
      { type: 'path', d: 'M9.25 13.25 12 10l2 2.5' },
      { type: 'circle', cx: 12, cy: 15, r: 2.4 },
      { type: 'line', x1: 12, y1: 12.6, x2: 12, y2: 17.4 },
      { type: 'line', x1: 9.6, y1: 15, x2: 14.4, y2: 15 },
    ],
  },
  habits: {
    label: 'Habits',
    shapes: [
      { type: 'path', d: 'M12 20c-4-1.8-6-4.7-5.6-8.4.4-4.1 4.3-7.2 8.2-5.3 3.2 1.6 3 6.6-.4 8.1-2.8 1.2-5.8-.6-5.8-3.3 0-2 1.7-3.5 4-3.5' },
      { type: 'path', d: 'M12 20v-4.5' },
      { type: 'path', d: 'M12 15.5c2.9-.3 5.1-1.7 6.7-4.1' },
    ],
  },
  health: {
    label: 'Health',
    shapes: [
      { type: 'path', d: 'M12 20s-7-4.4-7-10c0-2.3 1.5-4 3.7-4 1.5 0 2.7.8 3.3 2 .6-1.2 1.8-2 3.3-2 2.2 0 3.7 1.7 3.7 4 0 5.6-7 10-7 10Z' },
      { type: 'polyline', points: '7.4 12 9.7 12 11 9.1 13.6 15.1 14.8 12 16.7 12' },
    ],
  },
  finance: {
    label: 'Finance',
    shapes: [
      { type: 'rect', x: 5, y: 4, width: 11, height: 16, rx: 2 },
      { type: 'path', d: 'M8 8h5M8 11h5M8 14h3' },
      { type: 'circle', cx: 16.5, cy: 16.5, r: 3.5 },
      { type: 'path', d: 'M16.5 14.7v3.6M14.9 16.5h3.2' },
    ],
  },
  social: {
    label: 'Social',
    shapes: [
      { type: 'circle', cx: 12, cy: 6.5, r: 2.5 },
      { type: 'circle', cx: 7, cy: 15.5, r: 2.5 },
      { type: 'circle', cx: 17, cy: 15.5, r: 2.5 },
      { type: 'path', d: 'M10.8 8.7 8.2 13.3M13.2 8.7l2.6 4.6M9.5 15.5h5' },
    ],
  },
  character: {
    label: 'Character',
    shapes: [
      { type: 'path', d: 'M12 3.5 18.5 6v5.5c0 4.4-2.5 7.1-6.5 9-4-1.9-6.5-4.6-6.5-9V6L12 3.5Z' },
      { type: 'path', d: 'M12 7.4v8.8' },
      { type: 'path', d: 'M8.8 10.2c1.8 1 4.6 1 6.4 0' },
      { type: 'path', d: 'M9.4 15.2 12 17l2.6-1.8' },
    ],
  },
  reflect: {
    label: 'Reflect',
    shapes: [
      { type: 'path', d: 'M6 5.5c2.8-1.6 6.7-1.6 10 0v13c-3.3-1.6-7.2-1.6-10 0v-13Z' },
      { type: 'path', d: 'M16 5.5c.8-.5 1.6-.8 2.5-1v13c-.9.2-1.7.5-2.5 1' },
      { type: 'path', d: 'M8.2 11.8c1.9-2 5.1-2 7 0-1.9 2-5.1 2-7 0Z' },
      { type: 'circle', cx: 11.7, cy: 11.8, r: 1 },
    ],
  },
  academy: {
    label: 'Academy',
    shapes: [
      { type: 'path', d: 'M5 20V9l7-5 7 5v11' },
      { type: 'path', d: 'M8 20v-7.5c2.4-1 5.6-1 8 0V20' },
      { type: 'path', d: 'M9 9.5h6' },
      { type: 'path', d: 'M12 4v5.5' },
    ],
  },
  realm: {
    label: 'Realm',
    shapes: [
      { type: 'circle', cx: 12, cy: 12, r: 8 },
      { type: 'path', d: 'M4 12h16' },
      { type: 'path', d: 'M12 4c2.7 2.1 4 4.8 4 8s-1.3 5.9-4 8' },
      { type: 'path', d: 'M12 4c-2.7 2.1-4 4.8-4 8s1.3 5.9 4 8' },
      { type: 'circle', cx: 12, cy: 12, r: 2.1 },
    ],
  },
  quest: {
    label: 'Quest',
    shapes: [
      { type: 'path', d: 'M12 3.5 15.7 10l5.3 2-5.3 2L12 20.5 8.3 14 3 12l5.3-2L12 3.5Z' },
      { type: 'circle', cx: 12, cy: 12, r: 2.4 },
      { type: 'line', x1: 12, y1: 7.7, x2: 12, y2: 9.6 },
      { type: 'line', x1: 12, y1: 14.4, x2: 12, y2: 16.3 },
    ],
  },
  journal: {
    label: 'Journal',
    shapes: [
      { type: 'path', d: 'M6 4.5h9.5c1.4 0 2.5 1.1 2.5 2.5v12.5H8.5C7.1 19.5 6 18.4 6 17V4.5Z' },
      { type: 'path', d: 'M8.5 4.5v15' },
      { type: 'path', d: 'M11 9h4M11 12h3.2' },
      { type: 'path', d: 'M16 5.5l1 1 1-1' },
    ],
  },
  guild: {
    label: 'Guild',
    shapes: [
      { type: 'path', d: 'M4 10 12 4l8 6' },
      { type: 'path', d: 'M6 10v9h12v-9' },
      { type: 'path', d: 'M9 19v-6M15 19v-6' },
      { type: 'circle', cx: 12, cy: 13.5, r: 2.2 },
      { type: 'path', d: 'M8.8 8.7h6.4' },
    ],
  },
  physical: {
    label: 'Physical',
    shapes: [
      { type: 'path', d: 'M4.5 15.5h15' },
      { type: 'path', d: 'M6.5 13v5M17.5 13v5' },
      { type: 'path', d: 'M8.5 12.5v6M15.5 12.5v6' },
      { type: 'path', d: 'M9.5 15.5h5' },
      { type: 'path', d: 'M12 5.2c2.1 1.2 3.4 3.2 3.4 5.5H8.6c0-2.3 1.3-4.3 3.4-5.5Z' },
    ],
  },
  mental: {
    label: 'Mental',
    shapes: [
      { type: 'path', d: 'M8.5 18.5c-2.4-.9-4-3.1-4-5.8 0-3.4 2.7-6.2 6.1-6.2 1 0 1.9.2 2.7.7' },
      { type: 'path', d: 'M13.4 18.5c3.2-.4 5.7-3.1 5.7-6.4 0-3.5-2.8-6.4-6.3-6.4' },
      { type: 'path', d: 'M9.4 10.2h5.2M8.6 13h6.8M10.2 15.8h3.6' },
      { type: 'path', d: 'M12 6.2v12.2' },
    ],
  },
  spiritual: {
    label: 'Spiritual',
    shapes: [
      { type: 'path', d: 'M12 4.5c2.5 2 3.8 4.2 3.8 6.6 0 3-1.7 5.3-3.8 7.4-2.1-2.1-3.8-4.4-3.8-7.4 0-2.4 1.3-4.6 3.8-6.6Z' },
      { type: 'path', d: 'M7.2 17.1c2.3.9 7.3.9 9.6 0' },
      { type: 'path', d: 'M12 8.2v6.2M9.9 11.3h4.2' },
    ],
  },
  financial: {
    label: 'Financial',
    shapes: [
      { type: 'rect', x: 5, y: 5, width: 14, height: 14, rx: 3 },
      { type: 'path', d: 'M8 10.2h8M8 13.7h8' },
      { type: 'path', d: 'M12 8v8' },
      { type: 'path', d: 'M14.5 8.8c-.5-.5-1.3-.8-2.3-.8-1.3 0-2.2.6-2.2 1.6 0 2.2 4.7 1 4.7 3.4 0 1.2-1 2-2.6 2-1 0-1.9-.3-2.7-.9' },
    ],
  },
  creative: {
    label: 'Creative',
    shapes: [
      { type: 'circle', cx: 12, cy: 12, r: 7.6 },
      { type: 'circle', cx: 9, cy: 9.6, r: 0.8, strokeWidth: 2.2 },
      { type: 'circle', cx: 13, cy: 8.4, r: 0.8, strokeWidth: 2.2 },
      { type: 'circle', cx: 15.4, cy: 12.2, r: 0.8, strokeWidth: 2.2 },
      { type: 'path', d: 'M10.2 15.4c.9.8 2.7 1.2 4.2.3' },
      { type: 'path', d: 'M6.9 16.8c1.8-2 4.3-2.8 7.5-2.5' },
    ],
  },
  meals: {
    label: 'Meals',
    shapes: [
      { type: 'path', d: 'M7 4.5v7.2c0 1.3.9 2.3 2.1 2.3s2.1-1 2.1-2.3V4.5' },
      { type: 'path', d: 'M9.1 4.5v15' },
      { type: 'path', d: 'M15.4 4.7c1.5 1.5 2.1 3.3 1.8 5.5-.2 1.6-.9 2.8-2.1 3.5v5.8' },
      { type: 'path', d: 'M15.2 4.7v7.7' },
    ],
  },
  rituals: {
    label: 'Rituals',
    shapes: [
      { type: 'circle', cx: 12, cy: 12, r: 7.6 },
      { type: 'path', d: 'M12 4.4v3M12 16.6v3' },
      { type: 'path', d: 'M4.4 12h3M16.6 12h3' },
      { type: 'path', d: 'M6.7 6.7l2.1 2.1M15.2 15.2l2.1 2.1' },
      { type: 'path', d: 'M17.3 6.7l-2.1 2.1M8.8 15.2l-2.1 2.1' },
      { type: 'circle', cx: 12, cy: 12, r: 2.3 },
    ],
  },
  sleep: {
    label: 'Sleep',
    shapes: [
      { type: 'path', d: 'M18.6 15.9A7.6 7.6 0 0 1 8.1 5.4a8.1 8.1 0 1 0 10.5 10.5Z' },
      { type: 'path', d: 'M13.8 6.2h4.1l-4.1 4h4.5' },
    ],
  },
  exercise: {
    label: 'Exercise',
    shapes: [
      { type: 'path', d: 'M4.5 15.5h15' },
      { type: 'path', d: 'M6.5 13v5M17.5 13v5' },
      { type: 'path', d: 'M8.5 12.5v6M15.5 12.5v6' },
      { type: 'path', d: 'M9.5 15.5h5' },
      { type: 'path', d: 'M12 5.2c2.1 1.2 3.4 3.2 3.4 5.5H8.6c0-2.3 1.3-4.3 3.4-5.5Z' },
    ],
  },
  work: {
    label: 'Work',
    shapes: [
      { type: 'rect', x: 4.5, y: 7.5, width: 15, height: 11.5, rx: 2 },
      { type: 'path', d: 'M9 7.5V6.2c0-1 .8-1.7 1.8-1.7h2.4c1 0 1.8.7 1.8 1.7v1.3' },
      { type: 'path', d: 'M4.5 12h15' },
      { type: 'path', d: 'M10.4 12v1.3h3.2V12' },
    ],
  },
  study: {
    label: 'Study',
    shapes: [
      { type: 'path', d: 'M5.5 5.5c2.3-1 4.5-.9 6.5.4v13c-2-1.3-4.2-1.4-6.5-.4v-13Z' },
      { type: 'path', d: 'M12 5.9c2-1.3 4.2-1.4 6.5-.4v13c-2.3-1-4.5-.9-6.5.4' },
      { type: 'path', d: 'M8 9.2h2.1M8 12h2.1M14 9.2h2.1M14 12h2.1' },
    ],
  },
  hydration: {
    label: 'Hydration',
    shapes: [
      { type: 'path', d: 'M12 4.2s5 5.2 5 9.4A5 5 0 0 1 7 13.6c0-4.2 5-9.4 5-9.4Z' },
      { type: 'path', d: 'M9.4 14.2c.5 1.3 1.5 2 3 2.1' },
    ],
  },
  nutrition: {
    label: 'Nutrition',
    shapes: [
      { type: 'path', d: 'M12 19.5c-3.1-2.1-4.7-4.6-4.7-7.4 0-3.8 3.1-6.7 7.2-6.7 1.2 0 2.3.2 3.3.7-.3 4.9-2.2 9.4-5.8 13.4Z' },
      { type: 'path', d: 'M12.2 7.2c1.1-1.7 2.5-2.6 4.2-2.7' },
      { type: 'path', d: 'M9.8 11.4c1.4-.5 3-.5 4.8 0' },
    ],
  },
  task: {
    label: 'Task',
    shapes: [
      { type: 'rect', x: 5, y: 4.5, width: 14, height: 15.5, rx: 2.5 },
      { type: 'path', d: 'M8.2 9.2l1.4 1.4 2.5-2.7' },
      { type: 'path', d: 'M13.5 10h2.7' },
      { type: 'path', d: 'M8.2 14.6l1.4 1.4 2.5-2.7' },
      { type: 'path', d: 'M13.5 15.4h2.7' },
    ],
  },
  planning: {
    label: 'Planning',
    shapes: [
      { type: 'rect', x: 5, y: 5.5, width: 14, height: 14, rx: 2.5 },
      { type: 'path', d: 'M8 4v3M16 4v3M5 9h14' },
      { type: 'path', d: 'M8.2 13h2.2M13.6 13h2.2M8.2 16h2.2' },
      { type: 'path', d: 'M13.2 17.2l1.2 1.1 2.3-2.6' },
    ],
  },
};

function renderShape(shape: GlyphShape, key: number, defaultStrokeWidth: number) {
  const strokeWidth = shape.strokeWidth ?? defaultStrokeWidth;
  switch (shape.type) {
    case 'circle':
      return <circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} strokeWidth={strokeWidth} />;
    case 'line':
      return <line key={key} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} strokeWidth={strokeWidth} />;
    case 'path':
      return <path key={key} d={shape.d} strokeWidth={strokeWidth} />;
    case 'polyline':
      return <polyline key={key} points={shape.points} strokeWidth={strokeWidth} />;
    case 'rect':
      return <rect key={key} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} strokeWidth={strokeWidth} />;
  }
}

export interface RuneGlyphProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: RuneGlyphName;
  size?: number;
  strokeWidth?: number;
  title?: string;
}

/**
 * Sacred-geometry vector glyph system matching official app.runlifeos.com v1.50.99.
 */
export function RuneGlyph({
  name,
  size = 24,
  strokeWidth = 1.85,
  title,
  role,
  'aria-hidden': ariaHidden,
  ...rest
}: RuneGlyphProps) {
  const titleId = useId();
  const def = RUNE_GLYPHS[name] ?? RUNE_GLYPHS.lifeos;
  const decorative = !title;

  return (
    <svg
      {...rest}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={role ?? (title ? 'img' : undefined)}
      aria-hidden={ariaHidden ?? (decorative ? true : undefined)}
      aria-labelledby={title ? titleId : undefined}
      focusable="false"
    >
      {title && <title id={titleId}>{title}</title>}
      {def.shapes.map((shape, index) => renderShape(shape, index, strokeWidth))}
    </svg>
  );
}
