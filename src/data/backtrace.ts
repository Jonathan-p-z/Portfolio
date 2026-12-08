export type FrameId = 'school' | 'cybershield' | 'reverse' | 'bts' | 'bac';

export type Frame = {
  id: FrameId;
  masked?: number[];
};

// Most recent first, like a real backtrace. Text lives in messages/*.json.
export const frames: Frame[] = [
  { id: 'school', masked: [20, 14] },
  { id: 'cybershield' },
  { id: 'reverse' },
  { id: 'bts' },
  { id: 'bac' },
];
