import React, { useEffect, useState } from 'react';

function WikiImage({ title, alt, className }) {
  const [src, setSrc] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadImage() {
      try {
        const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
        const response = await fetch(endpoint);
        if (!response.ok) {
          throw new Error('Image request failed');
        }

        const data = await response.json();
        const imageUrl = data.thumbnail?.source || data.originalimage?.source || '';
        if (isMounted) {
          setSrc(imageUrl);
        }
      } catch {
        if (isMounted) {
          setSrc('');
        }
      }
    }

    loadImage();

    return () => {
      isMounted = false;
    };
  }, [title]);

  if (!src) {
    return <div className={`${className} image-fallback`}>Image loading...</div>;
  }

  return <img src={src} alt={alt} className={className} loading="lazy" referrerPolicy="no-referrer" />;
}

export default WikiImage;
