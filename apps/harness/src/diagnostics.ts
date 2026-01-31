export type Diagnostics = {
  gitSha?: string;
  supabaseUrl?: string;
  database?: {
    host?: string;
    port?: number;
    database?: string;
    user?: string;
    ssl?: boolean;
  };
  node?: {
    version: string;
    platform: string;
    arch: string;
  };
};

const redactUser = (u?: string | null) => (u ? u : undefined);

export const collectDiagnostics = async (): Promise<Diagnostics> => {
  const d: Diagnostics = {
    supabaseUrl: process.env.SUPABASE_URL,
    node: {
      version: process.version,
      platform: process.platform,
      arch: process.arch,
    },
  };

  // DATABASE_URL: redact password by ignoring it.
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl) {
    try {
      const u = new URL(dbUrl);
      const port = u.port ? Number(u.port) : undefined;
      d.database = {
        host: u.hostname || undefined,
        port: Number.isFinite(port) ? port : undefined,
        database: u.pathname?.replace(/^\//, "") || undefined,
        user: redactUser(u.username),
        ssl: u.searchParams.get("sslmode")
          ? u.searchParams.get("sslmode") !== "disable"
          : undefined,
      };
    } catch {
      // ignore
    }
  }

  // git SHA best-effort
  try {
    const p = Bun.spawnSync(["git", "rev-parse", "HEAD"], {
      cwd: new URL("..", import.meta.url).pathname,
      stdout: "pipe",
      stderr: "ignore",
    });
    if (p.exitCode === 0) {
      const sha = Buffer.from(p.stdout).toString("utf8").trim();
      if (sha) d.gitSha = sha;
    }
  } catch {
    // ignore
  }

  return d;
};
