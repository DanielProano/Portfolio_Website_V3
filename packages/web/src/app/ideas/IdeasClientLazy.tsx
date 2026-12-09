'use client';

import dynamic from 'next/dynamic';

export const IdeasClient = dynamic(
    () => import('./IdeasClient').then(m => m.IdeasClient),
    { ssr: false }
);
