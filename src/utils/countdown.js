function getCountdown() {
  const startDate = new Date(2026, 11, 14);
  const today = new Date();

  // Remove time to compare calendar dates
  today.setHours(0, 0, 0, 0);

  const difference = today.getTime() - startDate.getTime();

  const elapsedDays = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const remainingDays = 90 - elapsedDays;

  return Math.max(0, remainingDays);
}

export default getCountdown;