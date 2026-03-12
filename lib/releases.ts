const GITHUB_REPO = 'nitrocloudofficial/studio-releases';
const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

export interface ReleaseDownloads {
  mac: string;
  windows: string;
  windowsMsi: string;
  linux: string;
  linuxAppImage: string;
}

export interface ReleaseData {
  version: string;
  downloads: ReleaseDownloads;
}

const FALLBACK_RELEASE: ReleaseData = {
  version: '1.1.1',
  downloads: {
    mac: `https://github.com/${GITHUB_REPO}/releases/latest`,
    windows: `https://github.com/${GITHUB_REPO}/releases/latest`,
    windowsMsi: `https://github.com/${GITHUB_REPO}/releases/latest`,
    linux: `https://github.com/${GITHUB_REPO}/releases/latest`,
    linuxAppImage: `https://github.com/${GITHUB_REPO}/releases/latest`,
  },
};

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  assets: GitHubAsset[];
}

const ASSET_MATCHERS: Record<keyof ReleaseDownloads, (name: string) => boolean> = {
  mac: (n) => n.endsWith('-macos-universal.dmg'),
  windows: (n) => n.endsWith('-windows-x64.exe') && !n.endsWith('.sig'),
  windowsMsi: (n) => n.endsWith('-windows-x64.msi') && !n.endsWith('.sig'),
  linux: (n) => n.endsWith('-linux-x64.deb'),
  linuxAppImage: (n) => n.endsWith('-linux-x64.AppImage') && !n.endsWith('.sig'),
};

export async function fetchLatestRelease(): Promise<ReleaseData> {
  try {
    const res = await fetch(GITHUB_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 300 },
    });

    if (!res.ok) return FALLBACK_RELEASE;

    const data: GitHubRelease = await res.json();
    const version = data.tag_name.replace(/^v/, '');

    const downloads = { ...FALLBACK_RELEASE.downloads };
    for (const asset of data.assets) {
      for (const [key, matcher] of Object.entries(ASSET_MATCHERS)) {
        if (matcher(asset.name)) {
          downloads[key as keyof ReleaseDownloads] = asset.browser_download_url;
        }
      }
    }

    return { version, downloads };
  } catch {
    return FALLBACK_RELEASE;
  }
}
