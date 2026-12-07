import { useState } from "react";
import RecentActivity from "../components/dashboard/RecentActivity";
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

  return (
    <>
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
