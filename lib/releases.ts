/**
 * NitroStudio release artifacts and version.
 * Builds are copied from builds/ to public/releases/.
 */

export const NITROSTUDIO_VERSION = '1.2';

export const RELEASE_DOWNLOADS = {
  /** macOS (Apple Silicon & Intel - single .dmg) */
  mac: '/releases/nitrostudio.dmg',
  /** Windows 64-bit installer */
  windows: '/releases/nitrostudio.exe',
  /** Windows MSI installer */
  windowsMsi: '/releases/nitrostudio.msi',
  /** Linux .deb (Debian/Ubuntu) */
  linux: '/releases/nitrostudio.deb',
} as const;
