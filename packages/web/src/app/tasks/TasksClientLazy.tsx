'use client';

import dynamic from 'next/dynamic';

export const TasksClient = dynamic(
    () => import('./TasksClient').then(m => m.TasksClient),
    { ssr: false }
);
