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
  return (
    <section className="activity-breakdown">
      <h2>Activity Breakdown</h2>
      {activities.map((activity) => (
        <div key={activity.name}>
          <h3>{activity.name}</h3>
          <p>{activity.count} workouts</p>
          <p>{activity.duration} minutes</p>
          <p>{activity.calories.toLocaleString("en-GB")} calories</p>
        </div>
      ))}
    </section>
  );
}

export default ActivityBreakdown;
