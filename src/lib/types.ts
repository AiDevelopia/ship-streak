// The shapes the app works with. The database tables (task #9) should match these.

export interface Builder {
  user_id: string;
  handle: string;
  name: string;
  /** IANA time zone, e.g. "Africa/Lagos". A "day" is the builder's own day. */
  timeZone: string;
  /** Days of the week that don't break a streak. 0 = Sunday ... 6 = Saturday. */
  restDays: number[];
  /** Dates off, YYYY-MM-DD. They don't break a streak or add to it. */
  holidays: string[];
  role: string;
}

export interface Log {
  id: string;
  handle: string;
  /** The builder's local date, YYYY-MM-DD. */
  date: string;
  text: string;
  link?: string;
}
