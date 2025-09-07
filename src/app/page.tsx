'use client';
import { useState } from 'react';
import { useGetTopMoviesQuery } from '@/services/moviesApi';
import MovieCard from '@/components/MovieCard';

export default function Home() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetTopMoviesQuery(page);

  const movies = data?.results ?? [];

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{backgroundColor: 'white'}}>🎬 Top Rated Movies</h1>

      {isLoading && <p>Loading…</p>}

      <div className="cardset">
        {movies.map((m) => (
          <MovieCard key={m.id} m={m} />
        ))}
      </div>

      <div style={{ marginTop: 20, display: 'flex', gap: 8, backgroundColor: 'white' }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page >= 5}>
          Next
        </button>
      </div>
    </main>
  );
}
