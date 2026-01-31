import { z } from "zod";

export const TestCaseResultSchema = z.object({
  name: z.string(),
  status: z.enum(["pass", "fail", "skip"]),
  durationMs: z.number(),
  error: z.string().optional(),
  meta: z.record(z.unknown()).optional(),
});

export const SuiteResultSchema = z.object({
  suite: z.string(),
  cases: z.array(TestCaseResultSchema),
});

export const HarnessReportSchema = z.object({
  testRunId: z.string(),
  startedAt: z.string(),
  finishedAt: z.string(),
  totals: z.object({
    pass: z.number(),
    fail: z.number(),
    skip: z.number(),
  }),
  suites: z.array(SuiteResultSchema),
  suiteTimings: z
    .array(z.object({ suite: z.string(), durationMs: z.number() }))
    .optional(),
  diagnostics: z.record(z.unknown()).optional(),
});

export const HarnessSummarySchema = z.object({
  testRunId: z.string(),
  startedAt: z.string(),
  finishedAt: z.string(),
  totals: z.object({
    pass: z.number(),
    fail: z.number(),
    skip: z.number(),
  }),
  suiteTimings: z
    .array(z.object({ suite: z.string(), durationMs: z.number() }))
    .optional(),
  diagnostics: z.record(z.unknown()).optional(),
  failing: z.array(
    z.object({
      suite: z.string(),
      name: z.string(),
      error: z.string().optional(),
      meta: z.unknown().optional(),
    }),
  ),
});

export type HarnessReport = z.infer<typeof HarnessReportSchema>;
export type HarnessSummary = z.infer<typeof HarnessSummarySchema>;
