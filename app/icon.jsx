import { ImageResponse } from 'next/og';

export const size = { height: 64, width: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: '#2f6364',
        color: '#fffefa',
        display: 'flex',
        fontSize: 24,
        fontWeight: 800,
        height: '100%',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      iw
    </div>,
    size,
  );
}
