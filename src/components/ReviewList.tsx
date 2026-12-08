import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

type Props = {
  reviews: Review[];
};

export default function ReviewList({ reviews }: Props) {
  return (
    <section id="reviews">
      <h3 className="text-xl font-bold">
        관객 리뷰{" "}
        <span className="text-base text-amber-400">
          평균 {getAverageRating(reviews)}
        </span>
      </h3>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">
            {"★".repeat(reviews[0].rating)}
            {"☆".repeat(5 - reviews[0].rating)}
          </p>
          <p className="mt-2">{reviews[0].content}</p>
          <p className="mt-2 text-xs text-slate-500">{reviews[0].author}</p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">
            {"★".repeat(reviews[1].rating)}
            {"☆".repeat(5 - reviews[1].rating)}
          </p>
          <p className="mt-2">{reviews[1].content}</p>
          <p className="mt-2 text-xs text-slate-500">{reviews[1].author}</p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">
            {"★".repeat(reviews[2].rating)}
            {"☆".repeat(5 - reviews[2].rating)}
          </p>
          <p className="mt-2">{reviews[2].content}</p>
          <p className="mt-2 text-xs text-slate-500">{reviews[2].author}</p>
        </div>
      </div>
    </section>
  );
}
