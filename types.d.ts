declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.PNG' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '@tanstack/react-query' {
  import React from 'react';

  export class QueryClient {
    constructor(options?: any);
    setQueryData(key: any, data: any): void;
    getQueryData(key: any): any;
    invalidateQueries(options?: any): void;
  }

  export interface QueryClientProviderProps {
    client: QueryClient;
    children: React.ReactNode;
  }

  export const QueryClientProvider: React.ComponentType<QueryClientProviderProps>;

  export function useQuery(options: any): {
    data: any;
    isLoading: boolean;
    isError: boolean;
    error: any;
  };

  export function useMutation(options: any): {
    mutate: () => void;
    isLoading: boolean;
    isError: boolean;
    error: any;
  };
}
