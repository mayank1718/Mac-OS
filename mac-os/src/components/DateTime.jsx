import React, { useEffect, useState } from "react";

function formatDateTime(date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);

  const map = {};
  parts.forEach((p) => (map[p.type] = p.value));

  const weekday = (map.weekday || "").toLowerCase();
  const month = (map.month || "").toLowerCase();
  const day = map.day || "";
  const hour = map.hour || "";
  const minute = map.minute || "";
  const dayPeriod = map.dayPeriod || "";

  return `${weekday} ${month} ${day} , ${hour}:${minute} ${dayPeriod}`.trim();
}

const DateTime = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <div>{formatDateTime(now)}</div>;
};

export default DateTime;
