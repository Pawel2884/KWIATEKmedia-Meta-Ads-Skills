/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { existsSync } from "node:fs";
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// W sesji chmurowej Claude Code przeglądarka jest już zainstalowana pod tą ścieżką
// (pobieranie własnej wersji Remotion jest tam zablokowane). Lokalnie plik nie istnieje
// i Remotion pobierze przeglądarkę sam.
const CLOUD_BROWSER = "/opt/pw-browsers/chromium_headless_shell";
if (existsSync(CLOUD_BROWSER)) {
  Config.setBrowserExecutable(CLOUD_BROWSER);
}
