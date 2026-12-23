/** A running Python program that has the `tekto` package of python/ on its path. */
export interface PythonRun {
  /** Resolves with the next line it prints; rejects when it ends or says nothing for 20 s. */
  line(): Promise<string>;
  /** Stops it. */
  stop(): void;
}
/** Start `python3 -c code` against the dev server at `url`; PYTHON names another interpreter. */
export function python(code: string, url: string): PythonRun;
