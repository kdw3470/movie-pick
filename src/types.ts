export type Genre = "SF" | "드라마" | "액션" | "애니메이션";
export type AgeRating = "전체" | "12세" | "15세" | "청불";
export type ShowStatus = "상영중" | "개봉예정" | "상영종료";

export type CastMember = {
  name: string;
  role: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number;
  content: string;
};

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  ageRating: AgeRating;
  status: ShowStatus;
  runtime: number;
  director: string;
  synopsis: string;
  cast: CastMember[];
  reviews: Review[];
};
