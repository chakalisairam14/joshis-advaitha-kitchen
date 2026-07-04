/**
 * Helper utility to calculate the live business status of Joshi's Advaitha Kitchen.
 * Operating Timings (in India Standard Time):
 * - Daily Open: 7:00 AM
 * - Daily Close: 12:00 AM (Midnight)
 */

export type BusinessStatus = {
  isOpen: boolean;
  label: "OPEN NOW" | "CLOSED";
  statusText: string;
};

/**
 * Gets the current time in India (IST - UTC+5:30) regardless of the client browser's timezone.
 */
export function getIndiaTime(): Date {
  const localDate = new Date();
  const utcTime = localDate.getTime() + localDate.getTimezoneOffset() * 60000;
  // India is UTC+5.5 hours
  return new Date(utcTime + 3600000 * 5.5);
}

/**
 * Calculates the live business status.
 */
export function getBusinessStatus(): BusinessStatus {
  const now = getIndiaTime();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  const currentMinutes = hours * 60 + minutes;
  const openMinutes = 7 * 60; // 7:00 AM
  const closeMinutes = 24 * 60; // 12:00 AM (Midnight)

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  if (isOpen) {
    return {
      isOpen: true,
      label: "OPEN NOW",
      statusText: "Closes at 12:00 AM",
    };
  } else {
    return {
      isOpen: false,
      label: "CLOSED",
      statusText: "Opens at 7:00 AM",
    };
  }
}
