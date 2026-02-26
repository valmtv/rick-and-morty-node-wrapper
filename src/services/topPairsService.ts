import { fetchAllPages } from '../lib/apiRequest';
import type { Episode } from '../types';

export async function getTempEpisodeData() {
    const episodes = await fetchAllPages<Episode>('/episode');
    
    return {
        totalEpisodesFound: episodes.length,
        firstEpisodeName: episodes[0]?.name,
        charactersInFirstEpisode: episodes[0]?.characters
    };
}
