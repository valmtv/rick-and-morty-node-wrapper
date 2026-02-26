import express, { type Request, type Response } from 'express';
import { apiRequest, fetchAllPages } from './lib/apiRequest';
import { searchHandler } from './controlers/searchControler';
import { getTopPairs } from './services/topPairsService';
import { topPairsHandler } from './controlers/topPairsControler';

const app = express();

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', message: 'Server is running' });
});

// Temp Test
app.get('/test-api', async (req: Request, res: Response) => {
    try {
        const data = await apiRequest('/character/1');
        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch from Rick and Morty API' });
    }
});

// Temp Test 
app.get('/test-fetch-all', async (req: Request, res: Response) => {
    try {
        const data = await fetchAllPages('/character/?name=Rick');
        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch all pages from Rick and Morty API' });
    }
});

// Temp Test
app.get('/temp-pairs', async (req, res) => {
    try {
        const data = await getTopPairs(10, 50, 5);
        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch' });
    }
});

app.get('/search', searchHandler);
app.get('/top-pairs', topPairsHandler);

export default app;
