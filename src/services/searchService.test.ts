import { describe, it, expect, afterEach, jest } from '@jest/globals';
import { performSearch } from './searchService';
import * as api from '../lib/apiRequest';

// Tell jest to mock the apiRequest module
jest.mock('../lib/apiRequest');

describe('Search Service', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should fetch and combine characters, locations, and episodes', async () => {
        // Mock the fetchAllPages implementation to return fake data
        const fetchAllPagesMock = jest.spyOn(api, 'fetchAllPages');
        
        // Mock responses based on the call order (character, location, episode)
        fetchAllPagesMock.mockResolvedValueOnce([{ id: 1, name: 'Rick Sanchez', url: 'url/char/1' }]);
        fetchAllPagesMock.mockResolvedValueOnce([{ id: 1, name: 'Earth', url: 'url/loc/1' }]);
        fetchAllPagesMock.mockResolvedValueOnce([{ id: 1, name: 'Pilot', url: 'url/ep/1', characters: [] }]);

        const results = await performSearch('test');

        expect(fetchAllPagesMock).toHaveBeenCalledTimes(3);
        expect(results).toHaveLength(3);
        expect(results[0]).toEqual({ name: 'Rick Sanchez', type: 'character', url: 'url/char/1' });
        expect(results[1]).toEqual({ name: 'Earth', type: 'location', url: 'url/loc/1' });
        expect(results[2]).toEqual({ name: 'Pilot', type: 'episode', url: 'url/ep/1' });
    });

    it('should limit the results if a limit is provided', async () => {
        const fetchAllPagesMock = jest.spyOn(api, 'fetchAllPages');
        
        fetchAllPagesMock.mockResolvedValueOnce([{ id: 1, name: 'Rick 1', url: 'url/1' }, { id: 2, name: 'Rick 2', url: 'url/2' }]);
        fetchAllPagesMock.mockResolvedValueOnce([]);
        fetchAllPagesMock.mockResolvedValueOnce([]);

        const results = await performSearch('Rick', 1);

        expect(results).toHaveLength(1);
        expect(results[0]).toBeDefined();
        expect(results[0]?.name).toBe('Rick 1');
    });
});
