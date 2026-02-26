import { apiRequest, fetchAllPages } from '../lib/apiRequest';
import type { Episode, Character } from '../types';

export interface TopPairResult {
    character1: { name: string; url: string };
    character2: { name: string; url: string };
    episodes: number;
}

// Example: "https://rickandmortyapi.com/api/character/1" -> 1
function extractId(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 1], 10);
}

export function countCharacterPairs(episodes: Episode[]): Map<string, number> {
    const pairCounts = new Map<string, number>();

    for (const episode of episodes) {
        const characters = episode.characters;

        for (let i = 0; i < characters.length; i++) {
            for (let j = i + 1; j < characters.length; j++) {
                const id1 = extractId(characters[i]);
                const id2 = extractId(characters[j]);

                // Optimized by storing in desired order `min-max`
                const minId = id1 < id2 ? id1 : id2;
                const maxId = id1 < id2 ? id2 : id1;
                const pairKey = `${minId}-${maxId}`;

                pairCounts.set(pairKey, (pairCounts.get(pairKey) || 0) + 1);
            }
        }
    }
    return pairCounts;
}


export async function getTopPairs(min?: number, max?: number, limit: number = 20): Promise<TopPairResult[]> {
    const episodes = await fetchAllPages<Episode>('/episode');
    const pairCountsMap = countCharacterPairs(episodes);

    let sortedPairs = Array.from(pairCountsMap.entries());

    if (min !== undefined) {
        sortedPairs = sortedPairs.filter(pair => pair[1] >= min);
    }
    if (max !== undefined) {
        sortedPairs = sortedPairs.filter(pair => pair[1] <= max);
    }

    sortedPairs = sortedPairs
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit);

    if (sortedPairs.length === 0) return [];

    //console.log(`Filtered, sorted and limited - ${JSON.stringify(sortedPairs)}`);

    // Get the needed ids to fetch
    const uniqueIds = new Set<number>();
    for (const [pairKey] of sortedPairs) {
        const [id1, id2] = pairKey.split('-').map(Number);
        uniqueIds.add(id1);
        uniqueIds.add(id2);
    }
    //console.log(`ids to be fetched -  ${Array.from(uniqueIds).join(',')}`);

    const idsToFetch = Array.from(uniqueIds).join(',');
    let charactersData = await apiRequest<Character | Character[]>(`/character/${idsToFetch}`);
    if (!Array.isArray(charactersData)) {
        charactersData = [charactersData]; // forse to array to make life easier
    }
    //console.log(`Fetched characters - ${charactersData.map(c => c.name).join(',')}`);

    // map all the info
    const charLookup: Record<string, { name: string; url: string }> = {};
    for (const char of charactersData) {
        charLookup[char.id.toString()] = { name: char.name, url: char.url };
    }
    //console.log(`Character lookup - ${JSON.stringify(charLookup)}`);

    return sortedPairs.map(([pairKey, count]) => {
        const [id1, id2] = pairKey.split('-');
        return {
            character1: charLookup[id1],
            character2: charLookup[id2],
            episodes: count
        };
    });
}