import type { DailySummary, SleepSummary, Activity } from '../types/garmin';

function generateHRSamples(): Record<string, number> {
  const samples: Record<string, number> = {};
  for (let i = 0; i < 24 * 12; i++) {
    const offset = i * 300;
    const hour = i / 12;
    let base: number;
    if (hour < 7) base = 52 + Math.sin(i * 0.4) * 3;
    else if (hour < 9) base = 72 + Math.random() * 18;
    else if (hour < 17) base = 66 + Math.random() * 22;
    else if (hour < 18.5) base = 118 + Math.random() * 38;
    else base = 63 + Math.random() * 14;
    samples[String(offset)] = Math.round(base + Math.random() * 6 - 3);
  }
  return samples;
}

export const mockSummary: DailySummary = {
  summaryId: 'demo',
  calendarDate: new Date().toISOString().split('T')[0],
  startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400,
  steps: 9843,
  distanceInMeters: 7234,
  activeTimeInSeconds: 4320,
  activeKilocalories: 487,
  bmrKilocalories: 1820,
  moderateIntensityDurationInSeconds: 2700,
  vigorousIntensityDurationInSeconds: 1260,
  floorsClimbed: 14,
  minHeartRateInBeatsPerMinute: 48,
  averageHeartRateInBeatsPerMinute: 68,
  maxHeartRateInBeatsPerMinute: 156,
  restingHeartRateInBeatsPerMinute: 52,
  timeOffsetHeartRateSamples: generateHRSamples(),
  averageStressLevel: 28,
  maxStressLevel: 64,
  bodyBatteryChargedValue: 82,
  bodyBatteryDrainedValue: 45,
  bodyBatteryHighestValue: 94,
  bodyBatteryLowestValue: 31,
  bodyBatteryMostRecentValue: 76,
  averageSpo2: 97.4,
  lowestSpo2: 94,
};

export const mockSleep: SleepSummary = {
  summaryId: 'demo-sleep',
  calendarDate: new Date().toISOString().split('T')[0],
  startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400 + 82800,
  durationInSeconds: 27120,
  deepSleepDurationInSeconds: 5400,
  lightSleepDurationInSeconds: 13320,
  remSleepInSeconds: 6600,
  awakeDurationInSeconds: 1800,
  averageSpO2Value: 96.8,
  averageStressLevel: 16,
  overallSleepScore: { value: 79, qualifier: 'GOOD' },
  averageRespirationValue: 14.8,
};

export const mockActivities: Activity[] = [
  {
    summaryId: 'demo-act-1',
    activityType: 'RUNNING',
    startTimeInSeconds: Math.floor(Date.now() / 1000) - 3600 * 5,
    durationInSeconds: 3240,
    distanceInMeters: 8210,
    activeKilocalories: 487,
    averageHeartRateInBeatsPerMinute: 152,
    maxHeartRateInBeatsPerMinute: 174,
  },
  {
    summaryId: 'demo-act-2',
    activityType: 'CYCLING',
    startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400 * 2,
    durationInSeconds: 5400,
    distanceInMeters: 32450,
    activeKilocalories: 623,
    averageHeartRateInBeatsPerMinute: 138,
    maxHeartRateInBeatsPerMinute: 168,
  },
  {
    summaryId: 'demo-act-3',
    activityType: 'STRENGTH_TRAINING',
    startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400 * 3,
    durationInSeconds: 3600,
    distanceInMeters: 0,
    activeKilocalories: 312,
    averageHeartRateInBeatsPerMinute: 124,
    maxHeartRateInBeatsPerMinute: 155,
  },
  {
    summaryId: 'demo-act-4',
    activityType: 'WALKING',
    startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400 * 4,
    durationInSeconds: 2700,
    distanceInMeters: 3200,
    activeKilocalories: 145,
    averageHeartRateInBeatsPerMinute: 98,
    maxHeartRateInBeatsPerMinute: 118,
  },
  {
    summaryId: 'demo-act-5',
    activityType: 'YOGA',
    startTimeInSeconds: Math.floor(Date.now() / 1000) - 86400 * 5,
    durationInSeconds: 3000,
    distanceInMeters: 0,
    activeKilocalories: 168,
    averageHeartRateInBeatsPerMinute: 88,
    maxHeartRateInBeatsPerMinute: 112,
  },
];
