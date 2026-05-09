import { Router, Request, Response } from 'express';
import { getRequestToken, getAccessToken } from '../services/garminApi';
import '../types/session';

const router = Router();
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

router.get('/connect', async (req: Request, res: Response) => {
  try {
    const { token, tokenSecret } = await getRequestToken();
    req.session.oauthToken = token;
    req.session.oauthTokenSecret = tokenSecret;
    res.json({ authUrl: `https://connect.garmin.com/oauthConfirm?oauth_token=${token}` });
  } catch (err) {
    console.error('OAuth request token error:', err);
    res.status(500).json({ error: 'Failed to initiate OAuth flow' });
  }
});

router.get('/callback', async (req: Request, res: Response) => {
  const { oauth_token, oauth_verifier } = req.query;

  if (!oauth_token || !oauth_verifier || oauth_token !== req.session.oauthToken) {
    return res.redirect(`${FRONTEND_URL}?error=oauth_failed`);
  }

  try {
    const { accessToken, accessTokenSecret, userId } = await getAccessToken(
      req.session.oauthToken!,
      req.session.oauthTokenSecret!,
      oauth_verifier as string
    );

    req.session.accessToken = accessToken;
    req.session.accessTokenSecret = accessTokenSecret;
    req.session.userId = userId;
    delete req.session.oauthToken;
    delete req.session.oauthTokenSecret;

    res.redirect(`${FRONTEND_URL}?connected=true`);
  } catch (err) {
    console.error('OAuth access token error:', err);
    res.redirect(`${FRONTEND_URL}?error=oauth_failed`);
  }
});

router.get('/status', (req: Request, res: Response) => {
  res.json({ connected: !!req.session.accessToken, userId: req.session.userId });
});

router.post('/logout', (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: 'Failed to logout' });
    res.json({ success: true });
  });
});

export default router;
