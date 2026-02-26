import { fetchAllPages } from '../lib/apiRequest';
import type { Character, Location, Episode, SearchResult } from '../types';

export async function performSearch(term: string, limit?: number): Promise<SearchResult[]> {
    // Async fetch all in parallel 
    const [characters, locations, episodes] = await Promise.all([
        fetchAllPages<Character>(`/character/?name=${term}`),
        fetchAllPages<Location>(`/location/?name=${term}`),
        fetchAllPages<Episode>(`/episode/?name=${term}`)
    ]);

    // Map for correct type & combine all data 
    const results: SearchResult[] = [
        ...characters.map(c => ({ name: c.name, type: 'character', url: c.url })),
        ...locations.map(l => ({ name: l.name, type: 'location', url: l.url })),
        ...episodes.map(e => ({ name: e.name, type: 'episode', url: e.url }))
    ];

    if (limit !== undefined && limit > 0) {
        return results.slice(0, limit);
    }

    return results;
}
