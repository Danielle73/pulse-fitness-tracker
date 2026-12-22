import { useState } from "react";
import RecentActivity from "../components/dashboard/RecentActivity";
import StatCard from "../components/dashboard/StatCard";
import type {
  Activity as ActivityType,
  ActivityOption,
} from "../types/activity";
import ActivityBreakdown from "../components/dashboard/ActivityBreakdown";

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

  const activityBreakdown = activities.reduce<
    Record<
      string,
      {
        count: number;
        duration: number;
        calories: number;
      }
    >
  >((breakdown, activity) => {
    const existingActivity = breakdown[activity.name] ?? {
      count: 0,
      duration: 0,
      calories: 0,
    };

    breakdown[activity.name] = {
      count: existingActivity.count + 1,
      duration: existingActivity.duration + activity.duration,
      calories: existingActivity.calories + activity.calories,
    };

    return breakdown;
  }, {});

const breakdownItems = Object.entries(activityBreakdown).map(
  ([name, totals]) => ({
    name,
    ...totals,
  }),
);

  const highestActivityCount = Math.max(
    ...Object.values(activityBreakdown).map((activity) => activity.count),
    0,
  );

  const mostFrequentActivities = Object.entries(activityBreakdown)
    .filter(([, activity]) => activity.count === highestActivityCount)
    .map(([name]) => name);

  const mostFrequentActivityName =
    mostFrequentActivities.length > 1
      ? `It's a tie! ${mostFrequentActivities.join(" + ")}`
      : mostFrequentActivities[0] || "";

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
              {mostFrequentActivityName && (
                <span
                  className="activity-most-frequent-trophy"
                  aria-hidden="true"
                >
                  🏆
                </span>
              )}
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

      <ActivityBreakdown activities={breakdownItems} />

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
        showSorting={true}
        onAddActivity={onAddActivity}
        onDeleteActivity={onDeleteActivity}
        onUpdateActivity={onUpdateActivity}
      />
    </>
  );
}

export default Activity;
