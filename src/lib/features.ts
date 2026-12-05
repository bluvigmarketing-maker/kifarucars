// Public-site feature switches. Flip to true to turn a feature back on —
// the admin upload fields and stored data are untouched while it's off.

// Engine sound when hovering a vehicle card (plus the on/off toggle above
// the fleet).
export const ENGINE_SOUND_ENABLED = false;

// Vehicle videos: hover-autoplay on fleet cards and the video slide in the
// gallery on /fleet/[id].
export const VEHICLE_VIDEO_ENABLED = false;

// Kifaru Liquor drinks in the booking panel (picked and paid with the car).
// Off while the liquor shop is closed for maintenance: the panel shows an
// apology instead and bookings ignore any drinks sent. The shop has its own
// switch (MAINTENANCE_MODE in kifaru-liquor/src/lib/maintenance.ts) — flip both.
export const LIQUOR_ENABLED = false;
