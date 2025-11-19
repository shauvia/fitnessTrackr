import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { deleteActivityAPI } from "../api/activities";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();

  const [deleteError, setDeleteError] = useState(null);
  const [deleteWorkOutId, setDeleteWorkOutId] = useState(null);

  const tryDeleteActivity = async (excerciseId) => {
    try {
      await deleteActivityAPI(token, excerciseId);
      syncActivities();
    } catch (e) {
      setDeleteError(e.message);
      setDeleteWorkOutId(excerciseId);
    }
  };
  return (
    <ul>
      {activities.map((activity) => (
        // console.log("activity.id", activity.id),
        <li key={activity.id}>
          {activity.name}
          <button
            onClick={() => {
              tryDeleteActivity(activity.id);
              console.log("delactivity.id", activity.id);
            }}
          >
            Delete
          </button>
          {activity.id === deleteWorkOutId && deleteError ? (
            <p role="alert">{deleteError}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
