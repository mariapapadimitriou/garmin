export interface DailySummary {
  summaryId: string;
  calendarDate: string;
  startTimeInSeconds: number;
  steps: number;
  distanceInMeters: number;
  activeTimeInSeconds: number;
  activeKilocalories: number;
  bmrKilocalories: number;
  moderateIntensityDurationInSeconds: number;
  vigorousIntensityDurationInSeconds: number;
  floorsClimbed: number;
  minHeartRateInBeatsPerMinute: number;
  averageHeartRateInBeatsPerMinute: number;
  maxHeartRateInBeatsPerMinute: number;
  restingHeartRateInBeatsPerMinute: number;
  timeOffsetHeartRateSamples: Record<string, number>;
  averageStressLevel: number;
  maxStressLevel: number;
  bodyBatteryChargedValue: number;
  bodyBatteryDrainedValue: number;
  bodyBatteryHighestValue: number;
  bodyBatteryLowestValue: number;
  bodyBatteryMostRecentValue: number;
  averageSpo2: number;
  lowestSpo2: number;
}

export interface SleepSummary {
  summaryId: string;
  calendarDate: string;
  startTimeInSeconds: number;
  durationInSeconds: number;
  deepSleepDurationInSeconds: number;
  lightSleepDurationInSeconds: number;
  remSleepInSeconds: number;
  awakeDurationInSeconds: number;
  averageSpO2Value: number;
  averageStressLevel: number;
  overallSleepScore?: { value: number; qualifier: string };
  averageRespirationValue: number;
}

export interface Activity {
  summaryId: string;
  activityType: string;
  startTimeInSeconds: number;
  durationInSeconds: number;
  distanceInMeters: number;
  activeKilocalories: number;
  averageHeartRateInBeatsPerMinute: number;
  maxHeartRateInBeatsPerMinute: number;
}
