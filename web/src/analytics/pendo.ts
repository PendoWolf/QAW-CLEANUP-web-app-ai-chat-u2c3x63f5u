import type { NewTrip } from "../api/trips";

/** Property values Pendo accepts on a Track Event. */
export type TrackEventProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackEventProperties) => void;
}

declare global {
  interface Window {
    /** The Pendo agent, present once the Pendo install snippet has loaded. */
    pendo?: PendoAgent;
  }
}

/**
 * Sends a Pendo Track Event. Pendo attaches the visitor and account itself, so they
 * are never passed as properties. Does nothing when the Pendo agent isn't loaded, and
 * never lets a tracking failure break the app.
 */
export function trackEvent(eventName: string, properties: TrackEventProperties = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Tracking is best effort.
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** The non-sensitive details of a trip that Track Events report. */
export function tripEventProperties(trip: NewTrip): TrackEventProperties {
  const days = Math.round((Date.parse(trip.endDate) - Date.parse(trip.startDate)) / DAY_MS) + 1;
  return {
    destination: trip.destination.slice(0, 100),
    travelers: trip.travelers,
    trip_length_days: Number.isFinite(days) ? days : 0,
  };
}
