import { useEffect, useState } from "react";
import type { ActivityRange } from "../../types/dashboard";

type AppHeaderProps = {
  section: string;
  range: ActivityRange;
  onRangeChange: (range: ActivityRange) => void;
  userName: string;
};

function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }

  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }

  return "Good evening";
}

function AppHeader({
  section,
  range,
  onRangeChange,
  userName,
}: AppHeaderProps) {
  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const displayName = userName.trim() || "Pal";

  const userInitials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join("");

  const currentDate = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header>
      <div>
        <p className="eyebrow">
          {section} · {currentDate}
        </p>
        <h1>
          {greeting}, {displayName} <span aria-hidden="true">👋</span>
        </h1>
      </div>

      <div className="header-actions">
        <label className="date-picker">
          Range{" "}
          <select
            value={range}
            onChange={(event) => onRangeChange(event.target.value as ActivityRange)}
          >
            {(section === "Activity"
              ? ["This week", "This month", "This year", "All time"]
              : ["This week", "This month", "This year"]
            ).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <div className="avatar">{userInitials}</div>
      </div>
    </header>
  );
}

export default AppHeader;
