/* eslint-disable @typescript-eslint/no-explicit-any */
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

const fetchUser = (id: string) =>
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

const fetchUserPosts = (id: string) =>
  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then(res => res.json());

export default function UserDetails() {
  const { id } = useParams();

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
    error: userError,
  } = useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id!),
  });

  const {
    data: posts,
    isLoading: isPostsLoading,
    isError: isPostsError,
    error: postsError,
  } = useQuery({
    queryKey: ['posts', id],
    queryFn: () => fetchUserPosts(id!),
  });

  if (isUserLoading) return <div>Loading user...</div>;
  if (isUserError) return <div>Error loading user: {String(userError)}</div>;

  return (
    <div className='container'>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <h4>Posts</h4>
      {isPostsLoading ? (
        <div>Loading posts...</div>
      ) : isPostsError ? (
        <div>Error loading posts: {String(postsError)}</div>
      ) : (
        <ul>
          {posts.map((p: any) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
