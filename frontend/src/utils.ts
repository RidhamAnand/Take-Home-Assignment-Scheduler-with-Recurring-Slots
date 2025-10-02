export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatWeekDates = (date: Date): string[] => {
  const week = [];
  const startOfWeek = new Date(date);
  const day = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - day;
  startOfWeek.setDate(diff);

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);
    week.push(formatDate(currentDate));
  }

  return week;
};