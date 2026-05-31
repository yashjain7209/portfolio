import { useEffect, useState } from "react";

/** Local-time widget for the footer — a tiny React island (like the reference site). */
export default function LocalTime() {
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  if (!now) return <span className="label">Mumbai</span>;
  return <span className="label">Mumbai · {now} IST</span>;
}
