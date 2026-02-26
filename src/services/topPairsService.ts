import { fetchAllPages } from '../lib/apiRequest';
import type { Episode } from '../types';

// Example: "https://rickandmortyapi.com/api/character/1" -> 1
function extractId(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 1], 10);
}

export function countCharacterPairs(episodes: Episode[]): Map<string, number> {
    const pairCounts = new Map<string, number>();

    for (const episode of episodes) {
        const characters = episode.characters; // Array of character URLs

        for (let i = 0; i < characters.length; i++) {
            for (let j = i + 1; j < characters.length; j++) {
                const id1 = extractId(characters[i]);
                const id2 = extractId(characters[j]);

                // sort to ensure uniqueness (1-2 same as 2-1)
                const pairKey = [id1, id2].sort((a, b) => a - b).join('-');

                const currentCount = pairCounts.get(pairKey) || 0;
                pairCounts.set(pairKey, currentCount + 1);
            }
        }
    }

    return pairCounts;
}

// temp fucn to display results
export async function getTempPairCounts() {
    const episodes = await fetchAllPages<Episode>('/episode');
    const pairCountsMap = countCharacterPairs(episodes);

    const sortedPairs = Array.from(pairCountsMap.entries())
        .sort((a, b) => b[1] - a[1])

    return {
        totalUniquePairs: pairCountsMap.size,
        topRawPairs: sortedPairs
    };
}