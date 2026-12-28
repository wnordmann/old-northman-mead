/**
 * Announcements & Events Data
 * ---------------------------
 * Edit this file to add new announcements, flyers, or past event recaps.
 *
 * How to add a new event:
 * 1. Drop the flyer image into `public/assets/announcements/` (e.g. `spring-tasting.png`).
 * 2. Copy one object below and update `id`, `title`, `date` (YYYY-MM-DD), `displayDate`,
 *    `schedule`, `location`, `mapUrl`, `summary`, and `flyerImg`.
 * 3. Events stay listed in "Upcoming Announcements" through the end of their `date`
 *    (or optional `displayUntil` YYYY-MM-DD), then automatically move to "Past Events"
 *    once the date is over. (Set `forceStatus: 'past'` to archive manually at any time.)
 * 4. Upcoming events automatically feature on the Home page starting 30 days before
 *    their `date` (`HOME_FEATURE_WINDOW_DAYS`) and auto-hide after the date is over.
 *    (Optional per-event overrides: `homeWindowDays: 45` or `featureOnHome: true/false`.)
 */

export const HOME_FEATURE_WINDOW_DAYS = 30;

export const announcements = [
  {
    id: 'the-first-gathering',
    title: 'The First Gathering',
    badge: 'Save the Date',
    date: '2027-01-30',
    displayDate: 'Saturday, January 30, 2027',
    schedule: [
      { label: 'Doors Open', time: '1:00 PM' },
      { label: 'The First Toast', time: '3:00 PM' },
    ],
    location: '1432 Washington Avenue, St. Louis, Missouri',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=1432+Washington+Avenue,+St.+Louis,+Missouri',
    summary:
      "Join us for the inaugural gathering at Old Northmen's Meadery as we open our doors on Washington Avenue in St. Louis.",
    flyerImg: 'assets/announcements/first-gathering-flyer.png',
    flyerAlt:
      "Old Northmen's Meadery — The First Gathering, Save the Date: Saturday, January 30, 2027. Doors open 1:00 PM, The First Toast 3:00 PM. 1432 Washington Avenue, St. Louis, Missouri.",
    featuredExpressions: [
      { label: 'Oak-N-Orange', to: '/profile/oak-n-orange' },
      { label: 'Apple-Spiced', to: '/profile/apple-spiced' },
      { label: 'Óðrerir', to: '/profile/odrerir' },
    ],
    recap: '',
  },

  /*
  // Example past event entry (uncomment and edit to add a past event):
  {
    id: 'winter-solstice-preview',
    title: 'Winter Solstice Preview',
    badge: 'Past Gathering',
    date: '2026-12-21',
    displayDate: 'Monday, December 21, 2026',
    schedule: [{ label: 'Tasting', time: '6:00 PM – 9:00 PM' }],
    location: 'St. Louis, Missouri',
    mapUrl: '',
    summary: 'An intimate pre-opening tasting shared with early friends of the Hall.',
    flyerImg: 'assets/announcements/example-past-flyer.png',
    flyerAlt: 'Winter Solstice Preview flyer',
    recap: 'Thank you to everyone who raised a horn with us for our pre-opening tasting.',
  },
  */
];

/**
 * Splits announcements into `upcoming` (soonest first) and `past` (most recent first).
 * An announcement stays active through 11:59:59 PM local time on its `displayUntil`
 * (or `date`), then automatically moves to `past` once the date is over.
 */
export function partitionAnnouncements(items = announcements) {
  const now = new Date();

  const upcoming = [];
  const past = [];

  for (const item of items) {
    let isPast = false;
    const endDateStr = item.displayUntil || item.date;

    if (item.forceStatus === 'past') {
      isPast = true;
    } else if (item.forceStatus === 'upcoming') {
      isPast = false;
    } else if (endDateStr) {
      const [year, month, day] = endDateStr.split('-').map(Number);
      const endOfEventDay = new Date(year, month - 1, day, 23, 59, 59, 999);
      isPast = now > endOfEventDay;
    }

    if (isPast) {
      past.push(item);
    } else {
      upcoming.push(item);
    }
  }

  upcoming.sort((a, b) => a.date.localeCompare(b.date));
  past.sort((a, b) => b.date.localeCompare(a.date));

  return { upcoming, past };
}

/**
 * Returns upcoming announcements eligible to appear on the Home page:
 * - Only events whose `date` is within the next `HOME_FEATURE_WINDOW_DAYS` (30 days),
 *   staying visible through 11:59:59 PM on their `displayUntil` / `date`, then auto-hiding.
 * - Optional per-event `featureOnHome: true` forces showing on Home (while upcoming),
 *   `featureOnHome: false` keeps it on /announcements only, or `homeWindowDays` overrides 30.
 */
export function getHomeFeaturedAnnouncements(
  items = announcements,
  defaultWindowDays = HOME_FEATURE_WINDOW_DAYS
) {
  const { upcoming } = partitionAnnouncements(items);
  const now = new Date();

  return upcoming.filter((item) => {
    if (item.featureOnHome === false) return false;
    if (item.featureOnHome === true) return true;
    if (!item.date) return false;

    const windowDays =
      typeof item.homeWindowDays === 'number' ? item.homeWindowDays : defaultWindowDays;
    const [year, month, day] = item.date.split('-').map(Number);
    const eventStart = new Date(year, month - 1, day, 0, 0, 0, 0);
    const cutoff = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + windowDays,
      23,
      59,
      59,
      999
    );

    return eventStart <= cutoff;
  });
}
