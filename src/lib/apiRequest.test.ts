import { fetchAllPages } from './apiRequest';


describe('fetchAllPages validation', () => {
    it('fetchAllPages should follow info.next and combine results', async () => {
        global.fetch = jest.fn()
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    info: { next: 'https://rickandmortyapi.com/api/episode?page=2' },
                    results: [{ id: 1, name: 'Name 1' }]
                })
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    info: { next: null },
                    results: [{ id: 2, name: 'Name 2' }]
                })
            }) as jest.Mock;

        const results = await fetchAllPages<{ id: number; name: string }>('/episode');

        expect(global.fetch).toHaveBeenCalledTimes(2);
        
        expect(global.fetch).toHaveBeenNthCalledWith(1, 'https://rickandmortyapi.com/api/episode');
        expect(global.fetch).toHaveBeenNthCalledWith(2, 'https://rickandmortyapi.com/api/episode?page=2');
        
        expect(results).toHaveLength(2);
    });
});