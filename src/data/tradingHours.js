export const ADELAIDE_TIMEZONE = 'Australia/Adelaide';

export const generalTradingHours = [
  { day: 'Monday', dayIndex: 1, open: '07:00', close: '20:00', label: '7:00 AM–8:00 PM' },
  { day: 'Tuesday', dayIndex: 2, open: '07:00', close: '20:00', label: '7:00 AM–8:00 PM' },
  { day: 'Wednesday', dayIndex: 3, open: '07:00', close: '20:00', label: '7:00 AM–8:00 PM' },
  { day: 'Thursday', dayIndex: 4, open: '07:00', close: '20:00', label: '7:00 AM–8:00 PM' },
  { day: 'Friday', dayIndex: 5, open: '07:00', close: '20:00', label: '7:00 AM–8:00 PM' },
  { day: 'Saturday', dayIndex: 6, open: '08:00', close: '20:00', label: '8:00 AM–8:00 PM' },
  { day: 'Sunday', dayIndex: 0, open: '08:00', close: '20:00', label: '8:00 AM–8:00 PM' },
];

export const KITCHEN_CLOSE_TIME = '19:30';
export const KITCHEN_CLOSE_LABEL = 'Kitchen closes at 7:30 PM daily.';

export const pizzaTradingHours = [
  { day: 'Monday', dayIndex: 1, available: false, open: null, close: null, label: 'Unavailable' },
  { day: 'Tuesday', dayIndex: 2, available: false, open: null, close: null, label: 'Unavailable' },
  { day: 'Wednesday', dayIndex: 3, available: true, open: '15:00', close: '19:00', label: '3:00 PM–7:00 PM' },
  { day: 'Thursday', dayIndex: 4, available: true, open: '15:00', close: '19:00', label: '3:00 PM–7:00 PM' },
  { day: 'Friday', dayIndex: 5, available: true, open: '15:00', close: '19:00', label: '3:00 PM–7:00 PM' },
  { day: 'Saturday', dayIndex: 6, available: true, open: '15:00', close: '19:00', label: '3:00 PM–7:00 PM' },
  { day: 'Sunday', dayIndex: 0, available: true, open: '15:00', close: '19:00', label: '3:00 PM–7:00 PM' },
];

export const summaryHours = {
  weekdays: 'Monday–Friday: 7:00 AM–8:00 PM',
  weekends: 'Saturday–Sunday: 8:00 AM–8:00 PM',
  kitchen: 'Kitchen closes at 7:30 PM daily.',
  pizza: 'Wednesday–Sunday: 3:00 PM–7:00 PM',
};

/**
 * Manual overrides for public holidays or exceptional closures in YYYY-MM-DD (Australia/Adelaide).
 * Example:
 * {
 *   '2026-12-25': {
 *     cafeOpen: false,
 *     pizzaAvailable: false,
 *     note: 'Closed for Christmas Day',
 *   },
 * }
 */
export const tradingHourOverrides = {};

const WEEKDAY_MAP = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

function toMinutes(hhmm) {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function getAdelaideNowParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-AU', {
    timeZone: ADELAIDE_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') {
      parts[part.type] = part.value;
    }
  }

  const hour = parts.hour === '24' ? 0 : Number(parts.hour);
  const minute = Number(parts.minute);
  const dateKey = `${parts.year}-${parts.month}-${parts.day}`;
  const weekday = parts.weekday;
  const dayIndex = WEEKDAY_MAP[weekday] ?? 1;

  return {
    dateKey,
    weekday,
    dayIndex,
    hour,
    minute,
    minutesSinceMidnight: hour * 60 + minute,
    formattedTime: new Intl.DateTimeFormat('en-AU', {
      timeZone: ADELAIDE_TIMEZONE,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date),
  };
}

export function evaluateTradingStatus(date = new Date(), customOverrides = tradingHourOverrides) {
  const now = getAdelaideNowParts(date);
  const todayGeneral = generalTradingHours.find((d) => d.dayIndex === now.dayIndex);
  const todayPizza = pizzaTradingHours.find((d) => d.dayIndex === now.dayIndex);
  const override = customOverrides?.[now.dateKey] || null;

  const cafeOpenMin = toMinutes(override?.open || todayGeneral.open);
  const cafeCloseMin = toMinutes(override?.close || todayGeneral.close);
  const kitchenCloseMin = toMinutes(override?.kitchenClose || KITCHEN_CLOSE_TIME);

  let isCafeOpen =
    now.minutesSinceMidnight >= cafeOpenMin && now.minutesSinceMidnight < cafeCloseMin;
  let isKitchenOpen =
    isCafeOpen && now.minutesSinceMidnight < kitchenCloseMin;

  let isPizzaAvailable = false;
  if (todayPizza?.available) {
    const pOpen = toMinutes(override?.pizzaOpen || todayPizza.open);
    const pClose = toMinutes(override?.pizzaClose || todayPizza.close);
    isPizzaAvailable =
      now.minutesSinceMidnight >= pOpen && now.minutesSinceMidnight < pClose;
  }

  if (override) {
    if (typeof override.cafeOpen === 'boolean') {
      isCafeOpen = override.cafeOpen;
      if (!isCafeOpen) isKitchenOpen = false;
    }
    if (typeof override.kitchenOpen === 'boolean') {
      isKitchenOpen = override.kitchenOpen;
    }
    if (typeof override.pizzaAvailable === 'boolean') {
      isPizzaAvailable = override.pizzaAvailable;
    }
  }

  return {
    adelaideNow: now,
    todayGeneral,
    todayPizza,
    override,
    isCafeOpen,
    isKitchenOpen,
    isPizzaAvailable,
    cafeStatusLabel: isCafeOpen ? 'Café Open' : 'Café Closed',
    kitchenStatusLabel: isKitchenOpen ? 'Kitchen Open' : 'Kitchen Closed',
    pizzaStatusLabel: isPizzaAvailable ? 'Pizza Available' : 'Pizza Currently Unavailable',
  };
}
