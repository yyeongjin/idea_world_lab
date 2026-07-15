import { ImageResponse } from 'next/og';
import { LANGUAGES } from '../../src/journal.js';
import { SITE_NAME } from '../../src/site.js';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'stretch',
        background: '#f0eee9',
        color: '#25231f',
        display: 'flex',
        height: '100%',
        padding: 64,
        width: '100%',
      }}
    >
      <div
        style={{
          background: '#fffefa',
          border: '2px solid #ded9cf',
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
        }}
      >
        <div style={{ color: '#2f6364', display: 'flex', fontSize: 24, fontWeight: 700 }}>
          DEV JOURNAL
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 800 }}>{SITE_NAME}</div>
          <div style={{ color: '#6f6a63', display: 'flex', fontSize: 32 }}>
            Multilingual development notes, observations, roadmaps, and retrospectives
          </div>
        </div>
        <div style={{ color: '#4f5f45', display: 'flex', fontSize: 22 }}>
          {LANGUAGES.map((language) => language.short).join(' / ')}
        </div>
      </div>
    </div>,
    {
      height: 630,
      width: 1200,
    },
  );
}
