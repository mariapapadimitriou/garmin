import axios from 'axios';

const http = axios.create({ baseURL: '/api', withCredentials: true });

export async function checkAuthStatus(): Promise<{ connected: boolean; userId?: string }> {
  const { data } = await http.get('/auth/status');
  return data;
}

export async function initiateConnect(): Promise<string> {
  const { data } = await http.get('/auth/connect');
  return data.authUrl;
}

export async function logout(): Promise<void> {
  await http.post('/auth/logout');
}

export async function fetchDailySummary() {
  const { data } = await http.get('/garmin/summary');
  return data;
}

export async function fetchSleepData() {
  const { data } = await http.get('/garmin/sleep');
  return data;
}

export async function fetchActivities() {
  const { data } = await http.get('/garmin/activities');
  return data;
}
