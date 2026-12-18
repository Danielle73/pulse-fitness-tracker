import { useEffect, useState } from "react";
import { getStoredData, saveData } from "../utils/storage";

const moods = [
  { value: 1, label: "Rough", tone: "pink" },
  { value: 2, label: "Low", tone: "orange" },
  { value: 3, label: "Okay", tone: "purple" },
  { value: 4, label: "Good", tone: "blue" },
  { value: 5, label: "Great", tone: "teal" },
] as const;

type MoodValue = (typeof moods)[number]["value"];
type MoodEntries = Record<string, MoodValue>;

function MoodFace({ value }: { value: MoodValue }) {
  const mouth = [
    "M8 17 Q12 13 16 17",
    "M8.5 16.5 Q12 15 15.5 16.5",
    "M8 16 H16",
    "M8 15 Q12 19 16 15",
    "M7.5 14 Q12 20 16.5 14",
  ][value - 1];

  return (
    <svg
      aria-hidden="true"
      className="mood-face-icon"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      {value === 5 ? (
        <>
          <path
            d="M7.5 10 Q9 8.5 10.5 10 M13.5 10 Q15 8.5 16.5 10"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </>
      ) : (
        <>
          <circle cx="8.5" cy="10" r="0.8" fill="currentColor" />
          <circle cx="15.5" cy="10" r="0.8" fill="currentColor" />
        </>
      )}
      <path
        d={mouth}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function getLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Wellness() {
  const [moodEntries, setMoodEntries] = useState<MoodEntries>(() =>
    getStoredData<MoodEntries>("moodEntries", {}),
  );
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const todaysMood = moodEntries[todayKey];
  const recentDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));

    return {
      date,
      key: getLocalDateKey(date),
    };
  });

  useEffect(() => {
    saveData("moodEntries", moodEntries);
  }, [moodEntries]);

  function logMood(value: MoodValue) {
    setMoodEntries((entries) => ({ ...entries, [todayKey]: value }));
  }

  return (
    <section className="card panel mood-tracker" aria-labelledby="wellness-title">
      <div className="panel-head">
        <div>
          <h2 id="wellness-title">Mood check-in</h2>
          <p className="subtle">A quick moment to notice how you feel.</p>
        </div>
      </div>

      <fieldset className="mood-options">
        <legend>How are you feeling today?</legend>
        <div className="mood-options-list">
          {moods.map((mood) => (
            <button
              aria-pressed={todaysMood === mood.value}
              className={`mood-option${todaysMood === mood.value ? " active" : ""}`}
              key={mood.value}
              onClick={() => logMood(mood.value)}
              type="button"
            >
              <span
                aria-hidden="true"
                className={`mood-face mood-face-${mood.tone}`}
              >
                <MoodFace value={mood.value} />
              </span>
              <span>{mood.label}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <p aria-live="polite" className="mood-status">
        {todaysMood
          ? `Today's mood: ${moods[todaysMood - 1].label}. Your check-in is saved.`
          : "Choose a face to log your mood for today."}
      </p>

      <div aria-label="Mood check-ins for the last seven days" className="mood-history">
        <h3>Last 7 days</h3>
        <div className="mood-history-list">
          {recentDays.map(({ date, key }) => {
            const mood = moodEntries[key];

            return (
              <div className="mood-history-day" key={key}>
                <span>{new Intl.DateTimeFormat("en", { weekday: "short" }).format(date)}</span>
                <span
                  aria-label={mood ? moods[mood - 1].label : "No check-in"}
                  className={`mood-face ${mood ? `mood-face-${moods[mood - 1].tone}` : "mood-face-empty"} mood-history-face`}
                >
                  {mood ? <MoodFace value={mood} /> : "·"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Wellness;
