import type { Movie } from "../types";

export const movies: Movie[] = [
  // [0] 메인 영화
  {
    id: 1,
    title: "인터스텔라",
    year: 2014,
    genre: "SF",
    ageRating: "12세",
    status: "상영중",
    runtime: 169,
    director: "크리스토퍼 놀란",
    synopsis:
      "황폐해진 지구에서 식량난으로 인류가 멸망 위기에 처하자, 전직 우주비행사 쿠퍼는 인류가 살 수 있는 새로운 행성을 찾기 위해 웜홀 너머로 떠난다.",
    cast: [
      { name: "매튜 맥커너히", role: "쿠퍼" },
      { name: "앤 해서웨이", role: "브랜드" },
      { name: "제시카 차스테인", role: "머피" },
    ],
    reviews: [
      {
        id: 1,
        author: "호날두",
        rating: 5,
        content: "도킹 장면에서 숨 참고 봤어요. SIUUU!",
      },
      {
        id: 2,
        author: "메시",
        rating: 4,
        content: "러닝타임이 길지만 지루할 틈이 없어요.",
      },
      {
        id: 3,
        author: "손흥민",
        rating: 4,
        content: "음악이 장면을 완성시키는 영화. 찰칵!",
      },
    ],
  },

  // [1] 추천 영화 1
  {
    id: 2,
    title: "기생충",
    year: 2019,
    genre: "드라마",
    ageRating: "15세",
    status: "상영종료",
    runtime: 132,
    director: "봉준호",
    synopsis:
      "전원 백수인 기택네 장남 기우가 부잣집 과외를 맡게 되면서 두 가족의 만남이 걷잡을 수 없는 사건으로 번진다.",
    cast: [],
    reviews: [],
  },

  // [2] 추천 영화 2
  {
    id: 3,
    title: "범죄도시",
    year: 2017,
    genre: "액션",
    ageRating: "청불",
    status: "상영종료",
    runtime: 121,
    director: "강윤성",
    synopsis:
      "하얼빈에서 넘어온 신흥 범죄조직 보스 장첸 일당이 가리봉동을 장악하자, 괴물 형사 마석도가 이들을 소탕하기 위해 나선다.",
    cast: [],
    reviews: [],
  },

  // [3] 추천 영화 3
  {
    id: 4,
    title: "인사이드 아웃 2",
    year: 2024,
    genre: "애니메이션",
    ageRating: "전체",
    status: "상영종료",
    runtime: 96,
    director: "켈시 맨",
    synopsis:
      "13살이 된 라일리의 머릿속에 불안, 당황, 따분, 부럽 같은 새로운 감정들이 나타나면서 기존 감정들과 혼란이 시작된다.",
    cast: [],
    reviews: [],
  },
];
