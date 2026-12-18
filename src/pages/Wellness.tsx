import { useEffect, useState } from "react";
import { getStoredData, saveData } from "../utils/storage";

const moods = [
  { value: 1, face: "😞", label: "Rough" },
  { value: 2, face: "😕", label: "Low" },
  { value: 3, face: "😐", label: "Okay" },
  { value: 4, face: "🙂", label: "Good" },
  { value: 5, face: "😄", label: "Great" },
] as const;

type MoodValue = (typeof moods)[number]["value"];
type MoodEntries = Record<string, MoodValue>;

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
              <span aria-hidden="true" className="mood-face">
                {mood.face}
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
                <span aria-label={mood ? moods[mood - 1].label : "No check-in"}>
                  {mood ? moods[mood - 1].face : "·"}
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
