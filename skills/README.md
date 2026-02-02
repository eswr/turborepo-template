# Jukebox Agent Skills

This directory contains AI agent skills for the Jukebox monorepo. Each skill is a self-contained directory with a `SKILL.md` file containing YAML frontmatter metadata and instructions.

## Available Skills

| Skill                | Directory               | Purpose                                |
| -------------------- | ----------------------- | -------------------------------------- |
| Mobile Developer     | `mobile-developer/`     | Build, run, debug React Native app     |
| Supabase Backend     | `supabase-backend/`     | Supabase access, auth, RLS, typed DB   |
| Performance Engineer | `performance-engineer/` | Profile and optimize performance       |
| Test Automator       | `test-automator/`       | Create and stabilize automated tests   |
| Code Reviewer        | `code-reviewer/`        | Review PRs for quality and correctness |
| Error Detective      | `error-detective/`      | Triage, reproduce, and fix bugs        |
| Security Auditor     | `security-auditor/`     | Audit auth, secrets, dependencies      |

## Skill Structure

Each skill follows the AgentSkills convention:

```
skills/<skill-name>/
  SKILL.md              # Main skill document (YAML frontmatter + content)
  resources/            # Checklists, templates, reference docs
  scripts/              # Executable helper scripts
  tests/                # Skill validation (optional)
```

## SKILL.md Format

Every `SKILL.md` includes:

1. **YAML Frontmatter** - name, description, version, triggers, repo_paths
2. **When to Use** - Activation conditions
3. **Inputs I Need** - Required context from user
4. **Workflow** - Step-by-step process
5. **Definition of Done** - Completion criteria
6. **Guardrails** - What NOT to do
7. **Commands** - Copy-paste ready commands

## Shared Resources

The `_shared/` directory contains cross-skill references:

- `repo-map.md` - Repository structure and landmarks
- `commands.md` - Common commands reference

## Quick Reference

### Activate a Skill

Skills are triggered by keywords in the task description:

| Trigger Keywords                                                            | Skill                |
| --------------------------------------------------------------------------- | -------------------- |
| `apps/mobile`, `react native`, `expo`, `metro`, `gluestack`, `reanimated`   | Mobile Developer     |
| `supabase`, `database`, `rls`, `postgres`, `backend`, `api`, `service role` | Supabase Backend     |
| `slow`, `performance`, `profiling`, `fps`, `memory`, `startup time`         | Performance Engineer |
| `test`, `e2e`, `detox`, `coverage`, `flaky`, `automation`                   | Test Automator       |
| `review`, `PR`, `diff`, `code quality`, `architecture`                      | Code Reviewer        |
| `bug`, `crash`, `error`, `debug`, `investigate`, `reproduce`                | Error Detective      |
| `security`, `auth`, `secrets`, `vulnerability`, `audit`, `RLS`              | Security Auditor     |

### Run Skill Scripts

```bash
# Mobile Developer
./skills/mobile-developer/scripts/doctor.sh
./skills/mobile-developer/scripts/clean.sh

# Performance Engineer
./skills/performance-engineer/scripts/profile-mobile.sh

# Test Automator
./skills/test-automator/scripts/run-e2e.sh
./skills/test-automator/scripts/run-unit.sh

# Error Detective
./skills/error-detective/scripts/collect-logs.sh

# Security Auditor
./skills/security-auditor/scripts/dependency-audit.sh
./skills/security-auditor/scripts/secrets-scan.sh

# Supabase Backend
./skills/supabase-backend/scripts/generate-types.sh
bun run skills/supabase-backend/scripts/validate-env.ts
```

## Adding New Skills

1. Create directory: `skills/<skill-name>/`
2. Copy `SKILL.md` template from existing skill
3. Update YAML frontmatter
4. Add skill-specific resources and scripts
5. Update this README with the new skill

## Validation

Each skill can include a `tests/validate-skill.ts` script to verify:

- SKILL.md exists and has valid frontmatter
- Required sections are present
- Referenced scripts exist
- Resources are accessible

```bash
bun run skills/<skill-name>/tests/validate-skill.ts
```
