/**
 * Provides TypeScript declarations for Monaco Editor Web Worker imports.
 * Allows Angular's build system to resolve Monaco's `?worker` imports.
 */

declare module '*?worker' {
  const WorkerFactory: {
    new (): Worker;
  };

  export default WorkerFactory;
}