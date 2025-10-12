/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from '@tanstack/react-query';
import { Link } from "react-router-dom";

const fetchUsers = async () =>
  fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

export default function Users() {
  const {
    data: users,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 10000,
    refetchOnWindowFocus: false,
  });

  if (isLoading) return <div>Loading users...</div>;
  if (isError) return <div>Error: {String(error)}</div>;

  return (
    <div className='container'>
      <h3>Users List</h3>
      <button onClick={() => refetch()}>Refresh Users</button>
      <ul>
        {users.map((u: any) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
