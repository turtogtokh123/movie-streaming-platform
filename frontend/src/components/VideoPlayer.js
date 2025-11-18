'use client';

import { useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';

export default function VideoPlayer({ url, onReady }) {
  const playerRef = useRef(null);

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
      <ReactPlayer
        ref={playerRef}
        url={url}
        controls
        width="100%"
        height="100%"
        playing={false}
        onReady={onReady}
        config={{
          file: {
            attributes: {
              controlsList: 'nodownload',
            },
          },
        }}
      />
    </div>
  );
}
