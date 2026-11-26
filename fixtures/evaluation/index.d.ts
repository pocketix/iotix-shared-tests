// Types for index.js, for the editors' TypeScript specs.
export type EvaluationStatement = {
  name: string;
  condition?: string;
  block?: EvaluationStatement[];
  params?: unknown[];
};

export type EvaluationCase = {
  name: string;
  /** Overrides the fixture's language for this case, e.g. after a device update. */
  language?: string;
  values: Record<string, number | string>;
  commands?: { name: string; params: unknown[] }[];
  writes?: Record<string, unknown>;
  error?: { phase: string; message: string };
};

export type EvaluationFixture = {
  description: string;
  /**
   * The language file (under fixtures/evaluation) iotix-node validates the
   * program against before running it. Without one, it runs unvalidated.
   */
  language?: string;
  program: { block: EvaluationStatement[] };
  cases: EvaluationCase[];
};

/** fixtures/evaluation/language.json: every statement the fixtures use. */
export declare const language: Record<string, unknown>;

/** Every fixture, keyed by its path under fixtures/evaluation. */
export declare const fixtures: Record<string, EvaluationFixture>;
