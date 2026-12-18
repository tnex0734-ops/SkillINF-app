export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const SPEC_ALLOWED_EXTENSIONS = ['.pdf', '.fig', '.zip', '.png', '.jpg', '.jpeg', '.webp'];
export const RESUME_ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

export function validateHttpUrl(
  raw: string,
  options: { required?: boolean; label?: string } = {},
): string | undefined {
  const trimmed = raw.trim();
  const fieldLabel = options.label ?? 'URL';

  if (!trimmed) {
    return options.required
      ? `Enter a ${fieldLabel.toLowerCase()} starting with https:// or http://`
      : undefined;
  }

  try {
    const parsed = new URL(trimmed);
    const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    const hasValidHost =
      Boolean(parsed.hostname) &&
      (parsed.hostname.includes('.') || parsed.hostname === 'localhost');

    if (!isHttp || !hasValidHost) {
      return `Enter a valid ${fieldLabel.toLowerCase()} with a full domain (e.g. https://figma.com/...)`;
    }
    return undefined;
  } catch {
    return `Enter a valid ${fieldLabel.toLowerCase()} starting with https:// or http://`;
  }
}

export function extractUrlHost(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.hostname.replace(/^www\./i, '');
  } catch {
    return null;
  }
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateLocalFile(
  file: File,
  allowedExtensions: string[] = SPEC_ALLOWED_EXTENSIONS,
): { ok: true; sizeLabel: string } | { ok: false; error: string } {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = allowedExtensions.some((ext) => lowerName.endsWith(ext));
  if (!hasAllowedExt) {
    return {
      ok: false,
      error: `Unsupported file type. Allowed: ${allowedExtensions.join(', ')}`,
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      error: `${file.name} exceeds the 10 MB limit. Choose a smaller file.`,
    };
  }
  return { ok: true, sizeLabel: formatFileSize(file.size) };
}
