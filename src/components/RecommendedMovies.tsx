import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

type Props = {
  movies: Movie[];
};

export default function RecommendedMovies({ movies }: Props) {
  return (
    <section>
      <h3 className="text-xl font-bold">함께 보면 좋은 영화</h3>

      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className="h-28 bg-linear-to-br from-sky-400 to-teal-600"></div>
          <div className="p-4">
            <p className="font-bold">{movies[0].title}</p>
            <p className="text-sm text-slate-400">
              {movies[0].genre} · {formatRuntime(movies[0].runtime)}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className="h-28 bg-linear-to-br from-red-500 to-orange-700"></div>
          <div className="p-4">
            <p className="font-bold">{movies[1].title}</p>
            <p className="text-sm text-slate-400">
              {movies[1].genre} · {formatRuntime(movies[1].runtime)}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className="h-28 bg-linear-to-br from-amber-400 to-pink-600"></div>
          <div className="p-4">
            <p className="font-bold">{movies[2].title}</p>
            <p className="text-sm text-slate-400">
              {movies[2].genre} · {formatRuntime(movies[2].runtime)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
