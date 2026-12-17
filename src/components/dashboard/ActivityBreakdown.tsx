import { activityColors } from "../../utils/activityColors";
import { formatDuration } from "../../utils/formatters";

type ActivityBreakdownItem = {
  name: string;
  count: number;
  duration: number;
  calories: number;
};

type ActivityBreakdownProps = {
  activities: ActivityBreakdownItem[];
};

function ActivityBreakdown({ activities }: ActivityBreakdownProps) {
  const maxWorkouts = Math.max(...activities.map(({ count }) => count), 0);

  function renderWorkoutProgress(activity: ActivityBreakdownItem) {
    const percentage =
      maxWorkouts > 0 ? (activity.count / maxWorkouts) * 100 : 0;

    return (
      <div className="activity-breakdown-metric">
        <span>{activity.count}</span>
        <div
          className="activity-breakdown-bar"
          role="progressbar"
          aria-label={`${activity.name}: ${activity.count} workouts`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
        >
          <span
            className={activityColors[activity.name] ?? "teal"}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <section className="card panel activity-breakdown">
      <div className="panel-head">
        <div>
          <h2>Activity Breakdown</h2>
          <p className="subtle">Progress by activity type</p>
        </div>
      </div>
      <table className="activity-breakdown-table">
        <thead>
          <tr>
            <th scope="col">Activity</th>
            <th scope="col">Workouts</th>
            <th scope="col">Duration</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.name}>
              <th className="activity-breakdown-name" scope="row">
                {activity.name}
              </th>
              <td>{renderWorkoutProgress(activity)}</td>
              <td>
                <span
                  className="activity-breakdown-value"
                  aria-label={`${activity.duration} minutes`}
                >
                  {formatDuration(activity.duration)}
                </span>
              </td>
              <td>
                <span
                  className="activity-breakdown-value"
                  aria-label={`${activity.calories.toLocaleString("en-GB")} calories`}
                >
                  {activity.calories.toLocaleString("en-GB")}
                </span>
              </td>
            </tr>
          ))}
          {activities.length === 0 && (
            <tr>
              <td className="activity-breakdown-empty" colSpan={4}>
                No workouts recorded during this period
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default ActivityBreakdown;
