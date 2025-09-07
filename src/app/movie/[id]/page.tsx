'use client';
import { useParams } from 'next/navigation';
import { useGetMovieByIdQuery } from '@/services/moviesApi';

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useGetMovieByIdQuery(Number(id));
  const styleDefault = { padding: 24, backgroundColor: 'white', margin: 10  }
  if (isLoading) return <main style={styleDefault}>Loading…</main>;
  if (!data) return <main style={styleDefault}>Not found.</main>;

  return (
    <main style={styleDefault}>
      <h1>{data.title}</h1>
      <p>{data.overview}</p>
      <p>Release: {data.release_date}</p>
      <p>⭐ {data.vote_average.toFixed(1)}</p>
    </main>
  );
}
