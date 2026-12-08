import type { AgeRating, Review } from "../types";

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hours}시간 ${rest}분`;
}

export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  const avg = sum / reviews.length;

  return Math.round(avg * 10) / 10;
}

export function getAgeRatingClass(rating: AgeRating): string {
  if (rating === "전체") return "bg-green-600 text-white";
  if (rating === "12세") return "bg-sky-600 text-white";
  if (rating === "15세") return "bg-orange-600 text-white";
  return "bg-red-600 text-white";
}
