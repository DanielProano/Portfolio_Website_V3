'use client';

import dynamic from 'next/dynamic';

export const AudioClient = dynamic(
    () => import('./AudioClient').then(m => m.AudioClient),
    { ssr: false }
);
