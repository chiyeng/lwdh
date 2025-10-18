/**
 * Annual New Year countdown utility
 *
 * Exports:
 * - startAnnualCountdown(callback): Start ticking once per second toward next Jan 1 00:00 local time.
 *   Returns a controller { stop() } that clears timers.
 * - attachAnnualCountdown(el): Convenience to attach countdown text (D:HH:MM:SS) to a DOM element.
 *   Returns a controller { stop() } identical to startAnnualCountdown.
 * - formatParts(parts): Format {days, hours, minutes, seconds} into D:HH:MM:SS.
 *
 * Implementation details:
 * - Aligns updates to the system clock second boundary to minimize drift.
 * - When the target moment is reached, automatically rolls over to the next year's Jan 1.
 */

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function nextJan1(from = new Date()) {
  const year = from.getFullYear();
  // Next Jan 1st at 00:00 local time is always Jan 1 of the next year
  return new Date(year + 1, 0, 1, 0, 0, 0, 0);
}

export function msToParts(ms) {
  if (ms < 0) ms = 0;
  const days = Math.floor(ms / DAY);
  const hours = Math.floor((ms % DAY) / HOUR);
  const minutes = Math.floor((ms % HOUR) / MINUTE);
  const seconds = Math.floor((ms % MINUTE) / SECOND);
  return { days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatParts(parts) {
  return `${parts.days}:${pad2(parts.hours)}:${pad2(parts.minutes)}:${pad2(parts.seconds)}`;
}

export function startAnnualCountdown(callback) {
  let stopped = false;
  let timeoutId = null;
  let target = nextJan1();

  const tick = () => {
    if (stopped) return;
    const now = Date.now();

    // Rollover: if past or exactly at target, move to next year's Jan 1
    if (now >= target.getTime()) {
      target = nextJan1(new Date(now));
    }

    const remaining = target.getTime() - now;
    try {
      callback(msToParts(remaining));
    } catch (_) {
      // Swallow callback errors to avoid breaking the scheduler
    }

    // Align next tick close to the next second boundary to reduce drift
    const msToNextSecond = SECOND - (now % SECOND);
    timeoutId = setTimeout(tick, msToNextSecond + 1);
  };

  // Prime immediate update
  tick();

  return {
    stop() {
      stopped = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }
  };
}

export function attachAnnualCountdown(el) {
  const controller = startAnnualCountdown((parts) => {
    el.textContent = formatParts(parts);
  });
  return controller;
}
