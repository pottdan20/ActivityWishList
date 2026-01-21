export type Category = {
  id: string;
  name: string;
  color?: string;
  createdAt: string;
};

export type Activity = {
    id: string;
    title: string;
    categoryIds: string[];
    notes?: string;
    done: boolean;
    createdAt: string;
}

// Platform
export type RequestState<T> = 
    | { status: 'idle' }
    | { status: 'loading'; requestId: number}
    | { status: 'success'; data: T}
    | { status: 'error'; message: string ; retryable: boolean};

export type IdMap<T extends {id: string}> = Record<string, T>;