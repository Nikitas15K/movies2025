import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
};

type MoviesResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export const moviesApi = createApi({
  reducerPath: 'moviesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_TMDB_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getTopMovies: builder.query<MoviesResponse, number | void>({
      // TMDB → top rated
      query: (page = 1) => `/top_rated?page=${page}`,
    }),
    getMovieById: builder.query<Movie, number>({
      query: (id) => `/${id}`,
    }),
  }),
});

export const { useGetTopMoviesQuery, useGetMovieByIdQuery } = moviesApi;
