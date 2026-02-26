import { type Request, type Response} from 'express';
import { getTopPairs } from '../services/topPairsService';

export const topPairsHandler = async (req: Request, res: Response): Promise<void> => {
    try { 
        const min = req.query.min ? parseInt(req.query.min as string, 10) : undefined;
        const max = req.query.max ? parseInt(req.query.max as string, 10) : undefined;
        const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

        if (min !== undefined && isNaN(min)) {
            res.status(400).json({ error: "Query parameter 'min' must be a valid number" });
            return;
        }
        if (max !== undefined && isNaN(max)) {
            res.status(400).json({ error: "Query parameter 'max' must be a valid number" });
            return;
        }
        if (limit !== undefined && isNaN(limit)) {
            res.status(400).json({ error: "Query parameter 'limit' must be a valid number" });
            return;
        }

        const data = await getTopPairs(min, max, limit);

        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch top pairs' });
    }
};