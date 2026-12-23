export enum JobStatus {
  Pending = 'pending',
  Processing = 'processing',
  Completed = 'completed',
  Failed = 'failed',
}

export enum OperationType {
  Resize = 'resize',
  Grayscale = 'grayscale',
  Blur = 'blur',
  EdgeDetect = 'edge-detect',
  Brightness = 'brightness',
  Contrast = 'contrast',
}

export interface IResizeOperation {
  readonly type: OperationType.Resize;
  readonly width?: number;
  readonly height?: number;
}

export interface IGrayscaleOperation {
  readonly type: OperationType.Grayscale;
}

export interface IBlurOperation {
  readonly type: OperationType.Blur;
  readonly sigma: number;
}

export interface IEdgeDetectOperation {
  readonly type: OperationType.EdgeDetect;
}

export interface IBrightnessOperation {
  readonly type: OperationType.Brightness;
  readonly value: number;
}

export interface IContrastOperation {
  readonly type: OperationType.Contrast;
  readonly value: number;
}

export type ImageOperation =
  | IResizeOperation
  | IGrayscaleOperation
  | IBlurOperation
  | IEdgeDetectOperation
  | IBrightnessOperation
  | IContrastOperation;

export interface IJobMessage {
  readonly jobId: string;
  readonly userId: string;
  readonly imageKey: string;
  readonly operations: readonly ImageOperation[];
  readonly width?: number;
  readonly height?: number;
  readonly submittedAt: string;
}
