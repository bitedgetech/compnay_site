declare module 'wav' {
    import { Transform, TransformOptions } from 'stream';
  
    export class Writer extends Transform {
      constructor(options?: WriterOptions);
    }
  
    export interface WriterOptions extends TransformOptions {
      channels?: number;
      sampleRate?: number;
      bitDepth?: number;
    }
}
