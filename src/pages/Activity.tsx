import { useState } from "react";
import RecentActivity from "../components/dashboard/RecentActivity";
import StatCard from "../components/dashboard/StatCard";
import type {
  Activity as ActivityType,
  ActivityOption,
} from "../types/activity";

type ActivityProps = {
  activities: ActivityType[];
  activityOptions: ActivityOption[];
  onAddActivity: (activityType: string, duration: number) => void;
  onDeleteActivity: (id: number) => void;
  onUpdateActivity: (updatedActivity: ActivityType) => void;
};

function Activity({
  activities,
  activityOptions,
  onAddActivity,
  onDeleteActivity,
  onUpdateActivity,
}: ActivityProps) {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredActivities =
    selectedFilter === "All"
      ? activities
      : activities.filter((activity) => activity.name === selectedFilter);

  const totalWorkouts = activities.length;

  const totalDuration = activities.reduce(
    (total, activity) => total + activity.duration,
    0,
  );

  const totalCalories = activities.reduce(
    (total, activity) => total + activity.calories,
    0,
  );

  const activityCounts = activities.reduce<Record<string, number>>(
    (counts, activity) => {
      counts[activity.name] = (counts[activity.name] ?? 0) + 1;

      return counts;
    },
    {},
  );

  console.log("Activity counts:", activityCounts);
  console.log("Activities:", activities);

  const highestActivityCount = Math.max(...Object.values(activityCounts), 0);

  const mostFrequentActivities = Object.entries(activityCounts)
    .filter(([, count]) => count === highestActivityCount)
    .map(([name]) => name);

  const mostFrequentActivityName =
    mostFrequentActivities.length > 1 ? `It's a tie! ${mostFrequentActivities.join(" + ")}` : mostFrequentActivities[0] || "";

  const mostFrequentActivityCount = highestActivityCount;

  const mostFrequentActivityDescription =
  mostFrequentActivities.length > 1
    ? `You done these workouts ${mostFrequentActivityCount} times`
    : `You done this workout ${mostFrequentActivityCount} times`;

  return (
    <>
      <section className="kpis" aria-label="Activity summary">
        <StatCard
          title="Total workouts"
          icon="✓"
          value={totalWorkouts}
          message="Workouts logged"
        />
        <StatCard
          title="Total duration"
          icon="◷"
          value={totalDuration}
          message="Minutes exercised"
        />
        <StatCard
          title="Calories burned"
          icon="♨"
          value={totalCalories.toLocaleString("en-GB")}
          message="Estimated calories"
        />
        <StatCard
          title="Most frequent activity"
          icon="♧"
          value={
            <span className="activity-most-frequent-value">
              {mostFrequentActivityName || "No activity yet"}
            </span>
          }
          message={
            mostFrequentActivityCount > 0
              ? mostFrequentActivityDescription
              : "Log a workout to get started"
          }
        />
      </section>

      <div className="activity-filters">
        <button
          className={`activity-filter${selectedFilter === "All" ? " active" : ""}`}
          type="button"
          onClick={() => setSelectedFilter("All")}
        >
          All
        </button>

        {activityOptions.map((activity) => (
          <button
            key={activity.name}
            className={`activity-filter${selectedFilter === activity.name ? " active" : ""}`}
            type="button"
            onClick={() => setSelectedFilter(activity.name)}
          >
            {activity.name}
          </button>
        ))}
      </div>

      <RecentActivity
        activities={filteredActivities}
        activityOptions={activityOptions}
        onAddActivity={onAddActivity}
        onDeleteActivity={onDeleteActivity}
        onUpdateActivity={onUpdateActivity}
      />
    </>
  );
}

export default Activity;
