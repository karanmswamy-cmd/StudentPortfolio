import type { PortfolioConfig } from '../types/portfolio';

const HASH_PREFIX = '#portfolio=';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): Uint8Array {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeConfigToShareUrl(config: PortfolioConfig): {
  url: string;
  omittedMedia: boolean;
} {
  let omittedMedia = false;

  const stripDataUrl = (value?: string): string => {
    if (!value) return '';
    if (value.startsWith('data:')) {
      omittedMedia = true;
      return '';
    }
    return value;
  };

  const shareable: PortfolioConfig = {
    ...config,
    personal: {
      ...config.personal,
      profileImage: stripDataUrl(config.personal.profileImage),
    },
    projects: config.projects.map((p) => ({
      ...p,
      image: stripDataUrl(p.image),
    })),
    achievements: config.achievements.map((a) => ({
      ...a,
      image: stripDataUrl(a.image),
    })),
    certifications: config.certifications.map((c) => ({
      ...c,
      image: stripDataUrl(c.image),
    })),
    resume: {
      ...config.resume,
      fileUrl: stripDataUrl(config.resume.fileUrl),
    },
  };

  const json = JSON.stringify(shareable);
  const bytes = new TextEncoder().encode(json);
  const encoded = toBase64Url(bytes);
  const baseUrl = `${window.location.origin}${window.location.pathname}`;

  return {
    url: `${baseUrl}${HASH_PREFIX}${encoded}`,
    omittedMedia,
  };
}

export function decodeConfigFromHash(
  hash: string,
  fallback: PortfolioConfig
): PortfolioConfig | null {
  if (!hash || !hash.startsWith(HASH_PREFIX)) {
    return null;
  }

  try {
    const encoded = hash.slice(HASH_PREFIX.length);
    if (!encoded) return null;

    const bytes = fromBase64Url(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<PortfolioConfig>;

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    return {
      ...fallback,
      ...parsed,
      seo: { ...fallback.seo, ...(parsed.seo ?? {}) },
      personal: { ...fallback.personal, ...(parsed.personal ?? {}) },
      hero: { ...fallback.hero, ...(parsed.hero ?? {}) },
      about: { ...fallback.about, ...(parsed.about ?? {}) },
      education: { ...fallback.education, ...(parsed.education ?? {}) },
      contact: { ...fallback.contact, ...(parsed.contact ?? {}) },
      appearance: { ...fallback.appearance, ...(parsed.appearance ?? {}) },
      resume: { ...fallback.resume, ...(parsed.resume ?? {}) },
    };
  } catch {
    return null;
  }
}
