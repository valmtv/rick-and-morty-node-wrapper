import type { ApiResponse } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function apiRequest<T>(endpoint: string): Promise<T> {
    const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;    
    const response = await fetch(url);

    if (!response.ok) {
        if (response.status === 404) {
            return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] } as unknown as T;
        }
        throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
}

// Fetches all pages by requesting info.next page
export async function fetchAllPages<T>(endpoint: string): Promise<T[]> {
    let allResults: T[] = [];
    let nextUrl: string | null = endpoint;

    while (nextUrl) {
        const data: ApiResponse<T> = await apiRequest<ApiResponse<T>>(nextUrl);
        if (data && data.results) {
            allResults = allResults.concat(data.results);
        }
        nextUrl = data.info?.next || null;
    }

    return allResults;
}
