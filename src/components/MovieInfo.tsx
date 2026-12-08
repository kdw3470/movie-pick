import type { Movie } from "../types";
import {
  formatRuntime,
  getAverageRating,
  getAgeRatingClass,
} from "../utils/movie";

type Props = {
  movie: Movie;
};

export default function MovieInfo({ movie }: Props) {
  return (
    <section className="flex flex-col gap-8 md:flex-row md:items-center">
      {/* 포스터 (그라데이션 박스) */}
      <div className="flex h-96 w-full shrink-0 items-end rounded-2xl bg-linear-to-br from-indigo-500 to-purple-800 p-5 md:w-64">
        <p className="text-2xl font-bold">{movie.title}</p>
      </div>

      <div>
        {/* 배지 */}
        <div className="flex gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${getAgeRatingClass(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              movie.status === "상영중"
                ? "bg-amber-400 text-slate-900"
                : "bg-slate-600 text-white"
            }`}
          >
            {movie.status}
          </span>
        </div>

        <h2 className="mt-3 text-4xl font-bold">{movie.title}</h2>
        <p className="mt-3 text-slate-300">
          {movie.year} · {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className="mt-2 text-slate-400">감독 {movie.director}</p>

        <p className="mt-3">
          <span className="text-2xl font-bold text-amber-400">
            ★ {getAverageRating(movie.reviews)}
          </span>
          <span className="text-sm text-slate-400">
            {" "}
            / 5 (리뷰 {movie.reviews.length}개)
          </span>
        </p>
      </div>
    </section>
  );
}
