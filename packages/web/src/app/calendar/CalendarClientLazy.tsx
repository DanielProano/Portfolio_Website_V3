'use client';

import dynamic from 'next/dynamic';

export const CalendarClient = dynamic(
    () => import('./CalendarClient').then(m => m.CalendarClient),
    { ssr: false }
);
