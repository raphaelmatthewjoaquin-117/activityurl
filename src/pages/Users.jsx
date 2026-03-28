import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "CLANKERS" },
  { id: 2, name: "BUGS" },
  { id: 3, name: "SQUIGGERS" },
];

export default function Users() {
  return (
    <>
      <h1>Users</h1>
      <div className="user-grid">
        {users.map((user) => (
          <article key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>Click to view profile detail page.</p>
            <Link to={`/users/${user.id}`} className="button-link">
              View {user.name}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}