/**
 * Computes current open/closed clinic status in Asia/Kolkata (IST)
 * based on Mon–Sat 10:00–12:30 and 17:00–20:30 schedule.
 */
export function getClinicLiveStatus(now = new Date()) {
  const istParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const partMap = Object.fromEntries(istParts.map((p) => [p.type, p.value]));
  const weekday = partMap.weekday;
  const hour = Number(partMap.hour) % 24;
  const minute = Number(partMap.minute);
  const mins = hour * 60 + minute;

  const isSunday = weekday === 'Sun';
  const morningOpen = 10 * 60;
  const morningClose = 12 * 60 + 30;
  const eveningOpen = 17 * 60;
  const eveningClose = 20 * 60 + 30;

  if (!isSunday && mins >= morningOpen && mins < morningClose) {
    return { isOpen: true, label: 'Open Now · Until 12:30 PM', todayName: weekday };
  }
  if (!isSunday && mins >= eveningOpen && mins < eveningClose) {
    return { isOpen: true, label: 'Open Now · Until 8:30 PM', todayName: weekday };
  }
  if (!isSunday && mins < morningOpen) {
    return { isOpen: false, label: 'Opens at 10:00 AM', todayName: weekday };
  }
  if (!isSunday && mins >= morningClose && mins < eveningOpen) {
    return { isOpen: false, label: 'Evening Session · 5:00 PM', todayName: weekday };
  }
  if (weekday === 'Sat' && mins >= eveningClose) {
    return { isOpen: false, label: 'Opens Mon · 10:00 AM', todayName: weekday };
  }
  if (isSunday) {
    return { isOpen: false, label: 'Closed Sun · Opens Mon 10 AM', todayName: weekday };
  }
  return { isOpen: false, label: 'Opens Tomorrow · 10:00 AM', todayName: weekday };
}
