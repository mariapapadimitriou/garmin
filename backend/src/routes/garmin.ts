import { Router, Request, Response, NextFunction } from 'express';
import { fetchDailySummary, fetchSleepData, fetchActivities } from '../services/garminApi';
import '../types/session';

const router = Router();

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.accessToken) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  next();
}

function getTimeRange(daysBack = 2) {
  const now = Math.floor(Date.now() / 1000);
  const start = Math.floor(new Date().setHours(0, 0, 0, 0) / 1000) - (daysBack - 1) * 86400;
  return { start, end: now };
}

router.get('/summary', requireAuth, async (req: Request, res: Response) => {
  try {
    const { start, end } = getTimeRange(2);
    const data = await fetchDailySummary(req.session.accessToken!, req.session.accessTokenSecret!, start, end);
    res.json(data);
  } catch (err) {
    console.error('Fetch summary error:', err);
    res.status(500).json({ error: 'Failed to fetch daily summary' });
  }
});

router.get('/sleep', requireAuth, async (req: Request, res: Response) => {
  try {
    const { start, end } = getTimeRange(2);
    const data = await fetchSleepData(req.session.accessToken!, req.session.accessTokenSecret!, start, end);
    res.json(data);
  } catch (err) {
    console.error('Fetch sleep error:', err);
    res.status(500).json({ error: 'Failed to fetch sleep data' });
  }
});

router.get('/activities', requireAuth, async (req: Request, res: Response) => {
  try {
    const { start, end } = getTimeRange(7);
    const data = await fetchActivities(req.session.accessToken!, req.session.accessTokenSecret!, start, end);
    res.json(data);
  } catch (err) {
    console.error('Fetch activities error:', err);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

export default router;
