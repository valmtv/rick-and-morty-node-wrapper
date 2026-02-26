import { type Request, type Response } from 'express';
import { performSearch } from '../services/searchService';

export const searchHandler = async (req: Request, res: Response): Promise<void> => {
    try {
        const term = req.query.term as string;
        const limitStr = req.query.limit as string;

        if (!term) {
            res.status(400).json({ error: "Query parameter 'term' is required" });
            return;
        }

        const limit = limitStr ? parseInt(limitStr, 10) : undefined;

        const results = await performSearch(term, limit);
        
        res.status(200).json(results);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};
