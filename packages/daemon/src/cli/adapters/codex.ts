import { access } from "node:fs/promises";
import { constants } from "node:fs";
import { delimiter, resolve } from "node:path";
import { CODEX_CONFIG_DIR } from "../paths.js";
import { fileExists } from "../helpers.js";
import type { Adapter, DoctorResult, InstallOpts, InstallResult, UninstallResult } from "../types.js";

const CODEX_ISSUE_URL = "https://github.com/n0mad-ai/bastra-recall/issues/15";
const PENDING_MESSAGE = `pending Codex MCP support — tracker: ${CODEX_ISSUE_URL}`;

async function findExecutable(name: string): Promise<string | null> {
  const suffixes = process.platform === "win32" ? ["", ".exe", ".cmd", ".bat"] : [""];
  for (const dir of (process.env.PATH ?? "").split(delimiter).filter(Boolean)) {
    for (const suffix of suffixes) {
      const candidate = resolve(dir, `${name}${suffix}`);
      try {
        await access(candidate, constants.X_OK);
        return candidate;
      } catch {
        // Try the next PATH entry.
      }
    }
  }
  return null;
}

async function codexInstall(opts: InstallOpts): Promise<InstallResult> {
  return {
    status: "not-implemented",
    message: opts.dryRun ? `would install when supported (${PENDING_MESSAGE})` : PENDING_MESSAGE,
    configPath: CODEX_CONFIG_DIR,
  };
}

async function codexUninstall(opts: { dryRun: boolean }): Promise<UninstallResult> {
  return {
    status: "not-implemented",
    message: opts.dryRun ? `would uninstall when supported (${PENDING_MESSAGE})` : PENDING_MESSAGE,
    configPath: CODEX_CONFIG_DIR,
  };
}

async function codexDoctor(): Promise<DoctorResult> {
  const details: Record<string, string> = {};
  const binary = await findExecutable("codex");
  details["codex-binary"] = binary ? `present (${binary})` : "not detected on PATH";
  details["codex-config-dir"] = (await fileExists(CODEX_CONFIG_DIR))
    ? `present (${CODEX_CONFIG_DIR})`
    : "not detected";
  details["mcp-registration"] = "not implemented yet";

  return {
    status: "not-implemented",
    message: PENDING_MESSAGE,
    details,
  };
}

export const codexAdapter: Adapter = {
  surface: "codex",
  description: "OpenAI Codex CLI (stub pending MCP support)",
  configPath: CODEX_CONFIG_DIR,
  install: codexInstall,
  uninstall: codexUninstall,
  doctor: codexDoctor,
};
