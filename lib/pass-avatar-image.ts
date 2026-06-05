import { renderToStaticMarkup } from 'react-dom/server';
import { AVATARS, getAvatarById } from '@/components/creator-pass/avatars';

export function pickRandomAvatarId(): number {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)]!.id;
}

export function renderAvatarSvgMarkup(avatarId: number): string {
  const avatar = getAvatarById(avatarId);
  return renderToStaticMarkup(avatar.render({ className: 'h-full w-full' }));
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to read avatar blob'));
    };
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read avatar blob'));
    reader.readAsDataURL(blob);
  });
}

export function svgMarkupToPngBlob(
  svgMarkup: string,
  width = 512,
  height = 512,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas is unavailable'));
        return;
      }
      ctx.drawImage(image, 0, 0, width, height);
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('Failed to encode avatar PNG'))),
        'image/png',
        0.92,
      );
    };
    image.onerror = () => reject(new Error('Failed to render avatar SVG'));
    image.src = url;
  });
}

export async function avatarIdToPngBlob(avatarId: number, size = 512): Promise<Blob> {
  const svg = renderAvatarSvgMarkup(avatarId);
  return svgMarkupToPngBlob(svg, size, size);
}

export async function avatarIdToDataUrl(avatarId: number, size = 512): Promise<string> {
  const blob = await avatarIdToPngBlob(avatarId, size);
  return blobToDataUrl(blob);
}
