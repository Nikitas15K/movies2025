'use client';
import Link from 'next/link';
import { Movie } from '@/services/moviesApi';
import { useAppDispatch, useAppSelector } from '@/libs/hooks';
import { toggleFavorite } from '@/state/favoriteSlice';

const IMG = process.env.NEXT_PUBLIC_TMDB_IMG_URL!;

export default function MovieCard({ m }: { m: Movie }) {
  const favs = useAppSelector((s) => s.favorites.ids);
  const dispatch = useAppDispatch();
  const isFav = favs.includes(m.id);

  return (
    <article className="card">
      <Link href={`/movie/${m.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={`${IMG}/${m.poster_path}`} alt={m.title} />
        <div className="text">
          <h3>
            <b>{m?.title}</b>
          </h3>
          <p>⭐ {m.vote_average.toFixed(1)}</p>
          <p className="text">{m?.overview}</p>
        </div>
      </Link>
      <button onClick={() => dispatch(toggleFavorite(m.id))}>
        {isFav ? '★ Remove Favorite' : '☆ Add Favorite'}
      </button>
    </article>
  );
}
