const BASE_URL = 'https://rickandmortyapi.com/api';

export async function apiRequest<T>(endpoint: string): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;
    
    const response = await fetch(url);

    if (!response.ok) {
        if (response.status === 404) {
            return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] } as unknown as T;
        }
        throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
}