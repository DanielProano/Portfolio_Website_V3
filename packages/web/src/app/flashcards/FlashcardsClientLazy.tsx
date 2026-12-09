'use client';

import dynamic from 'next/dynamic';

export const FlashcardsClient = dynamic(
    () => import('./FlashcardsClient').then(m => m.FlashcardsClient),
    { ssr: false }
);
