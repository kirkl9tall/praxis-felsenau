'use client';
import { useEffect, useState } from 'react';

/* Marks today in the week. The day comes from the clock in Zurich, in the visitor's browser,
   because the pages are built once and not every morning. */
export default function Today({ day }) {
  const [today, setToday] = useState(false);
  useEffect(() => {
    setToday(new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'Europe/Zurich' }).format(new Date()) === day);
  }, [day]);
  return today ? <span className="today">heute</span> : null;
}
