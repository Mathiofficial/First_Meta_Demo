export interface ScrollJourneyOptions {
  progress?: number;
  active?: boolean;
  onWebGLError?: (error: unknown) => void;
}

export interface ScrollJourneyController {
  setProgress(progress: number): void;
  setActive(active: boolean): void;
  destroy(): void;
}

export function init(
  canvas: HTMLCanvasElement,
  options?: ScrollJourneyOptions
): Promise<ScrollJourneyController>;
