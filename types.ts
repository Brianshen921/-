export type MoodType = 'relax' | 'adventure' | 'artistic' | 'chill';
export type RegionType = 'north' | 'central' | 'south' | 'east';

export interface Spot {
  name: string;
  type: 'spot' | 'food';
  time: string;
  desc: string;
  reviews: string[];
}

export interface TripData {
  id?: number; // timestamp for saved trips
  theme: string;
  quote: string;
  transport: string;
  spots: Spot[];
  mood?: MoodType;
  region?: RegionType;
}

export interface Database {
  [key: string]: {
    [key: string]: TripData;
  };
}