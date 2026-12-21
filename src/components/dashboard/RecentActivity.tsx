import { useState } from "react";
import type { FormEvent } from "react";
import type { Activity, ActivityOption } from "../../types/activity";
import { formatActivityDate } from "../../utils/formatters";

type RecentActivityProps = {
  activities: Activity[];
  activityOptions: ActivityOption[];
  onAddActivity: (activityType: string, duration: number) => void;
  onDeleteActivity: (id: number) => void;
  onUpdateActivity: (updatedActivity: Activity) => void;
};

function RecentActivity({
  activities,
  activityOptions,
  onAddActivity,
  onDeleteActivity,
  onUpdateActivity,
}: RecentActivityProps) {
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [activityType, setActivityType] = useState(activityOptions[0].name);
  const [duration, setDuration] = useState("");
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  const [sortOrder, setSortOrder] = useState("newest");

  const sortedActivities = [...activities].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortOrder === "oldest") {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    if (sortOrder === "longest") {
      return b.duration - a.duration;
    }
    if (sortOrder === "shortest") {
      return a.duration - b.duration;
    }

    return 0;
  });

  function handleCloseForm() {
    setIsAddingActivity(false);
    setEditingActivity(null);
    setActivityType(activityOptions[0].name);
    setDuration("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const minutes = Number(duration);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
      return;
    }

    if (editingActivity) {
      const selectedActivity = activityOptions.find(
        (activity) => activity.name === activityType,
      );

      if (!selectedActivity) return;

      onUpdateActivity({
        ...editingActivity,
        icon: selectedActivity.icon,
        name: selectedActivity.name,
        duration: minutes,
        calories: minutes * selectedActivity.caloriesPerMinute,
      });
    } else {
      onAddActivity(activityType, minutes);
    }

    setDuration("");
    setEditingActivity(null);
    setIsAddingActivity(false);
  }

  return (
    <section className="card panel table-panel">
      <div className="panel-head">
        <div>
          <h2>Recent activity</h2>
          <p className="subtle">Your latest workouts</p>
        </div>

        {/* <button
          className="primary-button"
          onClick={() => {
            if (isAddingActivity) {
              handleCloseForm();
            } else {
              setIsAddingActivity(true);
            }
          }}
        >
          {isAddingActivity ? "Close" : "+ Add activity"}
        </button> */}

        <div className="activity-history-controls">
          {showSorting && (
          <label>
            Sort by
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="longest">Longest duration</option>
              <option value="shortest">Shortest duration</option>
            </select>
          </label>
         )}

          <button
            className="primary-button"
            onClick={() => {
              if (isAddingActivity) {
                handleCloseForm();
              } else {
                setIsAddingActivity(true);
              }
            }}
          >
            {isAddingActivity ? "Close" : "+ Add activity"}
          </button>
        </div>
      </div>
      
      {isAddingActivity && (
        <form className="activity-form" onSubmit={handleSubmit}>
          <label>
            Activity
            <select
              value={activityType}
              onChange={(event) => setActivityType(event.target.value)}
            >
              {activityOptions.map((activity) => (
                <option key={activity.name}>{activity.name}</option>
              ))}
            </select>
          </label>
          <label>
            Duration (minutes)
            <input
              type="number"
              min="1"
              max="1440"
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              placeholder="e.g. 30"
              required
            />
          </label>
          <button className="primary-button" type="submit">
            Save activity
          </button>
        </form>
      )}
      <table>
        <thead>
          <tr>
            <th>Activity</th>
            <th>Date</th>
            <th>Duration</th>
            <th>Calories</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td>
                <div className="activity-name">
                  <span className="activity-badge">{activity.icon}</span>
                  {activity.name}
                </div>
              </td>

              <td>{formatActivityDate(activity.createdAt)}</td>

              {/* <td>{activity.createdAt}</td> */}
              <td>{activity.duration} min</td>
              <td>{activity.calories} kcal</td>
              <td>
                <span className="pill">Completed</span>
              </td>
              <td>
                <div className="activity-actions">
                  <button
                    className="activity-action activity-action-delete"
                    type="button"
                    onClick={() => {
                      const confirmed = window.confirm(
                        `Are you sure you want to delete this ${activity.name} activity?`,
                      );

                      if (confirmed) {
                        onDeleteActivity(activity.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                  <button
                    className="activity-action activity-action-edit"
                    type="button"
                    onClick={() => {
                      setEditingActivity(activity);
                      setActivityType(activity.name);
                      setDuration(String(activity.duration));
                      setIsAddingActivity(true);
                    }}
                  >
                    Edit
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {activities.length === 0 && (
            <tr>
              <td colSpan={6}>
                No activities yet. Add your first workout to get started!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default RecentActivity;
