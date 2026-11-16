import { ImageResponse } from 'next/og';

export const alt = 'NitroStack × Quad AI: Build your next MCP. — 24–26 November 2026';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#000', color: '#fafafa', padding: '62px 70px', flexDirection: 'column', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22 }}><span>NitroStack × Quad AI</span><span style={{ color: '#05A3FD' }}>MCP TO THE MOON</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 62, fontSize: 76, fontWeight: 700, letterSpacing: '-3px', lineHeight: 1.1 }}><span>NitroStack × Quad AI:</span><span style={{ color: '#187CF4' }}>Build your next MCP.</span></div>
      <div style={{ display: 'flex', marginTop: 'auto', borderTop: '1px solid #27272a', paddingTop: 28, justifyContent: 'space-between', fontSize: 25 }}><span>24—26 NOVEMBER 2026</span><span style={{ color: '#a1a1aa', fontSize: 19 }}>LEARN. BUILD. SHARE.</span></div>
    </div>,
    size,
  );
}
