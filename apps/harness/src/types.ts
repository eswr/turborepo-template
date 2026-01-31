export type TestStatus = "pass" | "fail" | "skip";

export type TestCaseResult = {
  name: string;
  status: TestStatus;
  durationMs: number;
  error?: string;
  meta?: Record<string, unknown>;
};

export type SuiteResult = {
  suite: string;
  cases: TestCaseResult[];
};

export type HarnessSummary = {
  testRunId: string;
  startedAt: string;
  finishedAt: string;
  totals: {
    pass: number;
    fail: number;
    skip: number;
  };
  suiteTimings?: Array<{ suite: string; durationMs: number }>;
  diagnostics?: Record<string, unknown>;
  failing: Array<{
    suite: string;
    name: string;
    error?: string;
    meta?: unknown;
  }>;
};

export type HarnessReport = {
  testRunId: string;
  startedAt: string;
  finishedAt: string;
  totals: {
    pass: number;
    fail: number;
    skip: number;
  };
  suites: SuiteResult[];
  suiteTimings?: Array<{ suite: string; durationMs: number }>;
  diagnostics?: Record<string, unknown>;
};
