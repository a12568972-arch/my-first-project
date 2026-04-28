'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { TaskProvider } from '@/context/TaskContext';

export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TaskProvider>
        {children}
      </TaskProvider>
    </QueryClientProvider>
  );
}