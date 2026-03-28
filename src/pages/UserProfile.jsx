import { useParams } from "react-router-dom";

export default function UserProfile() {
  const { id } = useParams();
  return (
    <div className="page-view">
      <h1>User Profile</h1>
      <p>Showing information for user ID: <strong>{id}</strong>.</p>
      <p>This is a dynamic route demonstration using <code>/users/:id</code>.</p>
    </div>
  );
}