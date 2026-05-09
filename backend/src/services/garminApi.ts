import OAuth from 'oauth-1.0a';
import crypto from 'crypto';
import axios from 'axios';

const GARMIN_REQUEST_TOKEN_URL = 'https://connectapi.garmin.com/oauth-service/oauth/request_token';
const GARMIN_ACCESS_TOKEN_URL = 'https://connectapi.garmin.com/oauth-service/oauth/access_token';
const GARMIN_API_BASE = 'https://healthapi.garmin.com/wellness-api/rest';

function createOAuth() {
  return new OAuth({
    consumer: {
      key: process.env.GARMIN_CONSUMER_KEY!,
      secret: process.env.GARMIN_CONSUMER_SECRET!,
    },
    signature_method: 'HMAC-SHA1',
    hash_function(base_string: string, key: string) {
      return crypto.createHmac('sha1', key).update(base_string).digest('base64');
    },
  });
}

export async function getRequestToken(): Promise<{ token: string; tokenSecret: string }> {
  const oauth = createOAuth();
  const requestData = { url: GARMIN_REQUEST_TOKEN_URL, method: 'POST' };
  const headers = oauth.toHeader(oauth.authorize(requestData));

  const response = await axios.post(GARMIN_REQUEST_TOKEN_URL, null, {
    headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded' },
  });

  const params = new URLSearchParams(response.data as string);
  return {
    token: params.get('oauth_token')!,
    tokenSecret: params.get('oauth_token_secret')!,
  };
}

export async function getAccessToken(
  oauthToken: string,
  oauthTokenSecret: string,
  verifier: string
): Promise<{ accessToken: string; accessTokenSecret: string; userId: string }> {
  const oauth = createOAuth();
  const token = { key: oauthToken, secret: oauthTokenSecret };
  const requestData = {
    url: GARMIN_ACCESS_TOKEN_URL,
    method: 'POST',
    data: { oauth_verifier: verifier },
  };
  const headers = oauth.toHeader(oauth.authorize(requestData, token));

  const response = await axios.post(
    GARMIN_ACCESS_TOKEN_URL,
    `oauth_verifier=${encodeURIComponent(verifier)}`,
    { headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded' } }
  );

  const params = new URLSearchParams(response.data as string);
  return {
    accessToken: params.get('oauth_token')!,
    accessTokenSecret: params.get('oauth_token_secret')!,
    userId: params.get('oauth_token')!,
  };
}

async function garminGet(
  endpoint: string,
  accessToken: string,
  accessTokenSecret: string,
  params: Record<string, string | number>
) {
  const qs = new URLSearchParams(
    Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)]))
  ).toString();
  const fullUrl = `${GARMIN_API_BASE}${endpoint}?${qs}`;

  const oauth = createOAuth();
  const token = { key: accessToken, secret: accessTokenSecret };
  const headers = oauth.toHeader(oauth.authorize({ url: fullUrl, method: 'GET' }, token));

  const response = await axios.get(fullUrl, { headers });
  return response.data;
}

export async function fetchDailySummary(
  accessToken: string,
  accessTokenSecret: string,
  startTime: number,
  endTime: number
) {
  return garminGet('/dailies', accessToken, accessTokenSecret, {
    uploadStartTimeInSeconds: startTime,
    uploadEndTimeInSeconds: endTime,
  });
}

export async function fetchSleepData(
  accessToken: string,
  accessTokenSecret: string,
  startTime: number,
  endTime: number
) {
  return garminGet('/sleeps', accessToken, accessTokenSecret, {
    uploadStartTimeInSeconds: startTime,
    uploadEndTimeInSeconds: endTime,
  });
}

export async function fetchActivities(
  accessToken: string,
  accessTokenSecret: string,
  startTime: number,
  endTime: number
) {
  return garminGet('/activities', accessToken, accessTokenSecret, {
    uploadStartTimeInSeconds: startTime,
    uploadEndTimeInSeconds: endTime,
  });
}
