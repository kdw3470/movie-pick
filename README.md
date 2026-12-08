# 🎬 MOVIE PICK

React + TypeScript + Tailwind CSS로 만든 영화 소개 정적 페이지입니다.
스파르타 KANT 부트캠프 CH2 미니 프로젝트 01 (1차 미션) 과제입니다.

메인 영화 **「인터스텔라」**의 포스터, 기본 정보, 줄거리, 출연진, 리뷰, 추천 영화를 보여줍니다.

---

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

---

## 기술 스택

| 구분 | 사용 기술 |
|-|-|
| 개발 환경 | Vite |
| 라이브러리 | React |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS v4 (`@tailwindcss/vite`) |

---

## 프로젝트 구조

```
src/
├── components/
│   ├── Header.tsx              # 상단 로고 + 메뉴 링크
│   ├── MovieInfo.tsx           # 포스터, 등급/상영 배지, 기본 정보, 평점
│   ├── Synopsis.tsx            # 줄거리
│   ├── CastList.tsx            # 출연진 카드 3장
│   ├── ReviewList.tsx          # 리뷰 카드 3장 + 평균 평점
│   ├── RecommendedMovies.tsx   # 추천 영화 카드 3장
│   └── Footer.tsx              # 하단 저작권
├── data/
│   └── movies.ts               # 영화 4편 데이터 (메인 1 + 추천 3)
├── utils/
│   └── movie.ts                # 데이터 가공 함수 3개
├── types.ts                    # Union 타입 3개 + 객체 타입 3개
├── App.tsx                     # 컴포넌트 조립
├── main.tsx
└── index.css
```

---

## 구현 내용

### 타입 설계 (`types.ts`)

| 종류 | 타입 | 역할 |
|-|-|-|
| Union | `Genre` | 영화 장르 (`"SF" \| "드라마" \| "액션" \| "애니메이션"`) |
| Union | `AgeRating` | 관람 등급 (`"전체" \| "12세" \| "15세" \| "청불"`) |
| Union | `ShowStatus` | 상영 상태 (`"상영중" \| "개봉예정" \| "상영종료"`) |
| 객체 | `CastMember` | 출연진 (`name`, `role`) |
| 객체 | `Review` | 리뷰 (`id`, `author`, `rating`, `content`) |
| 객체 | `Movie` | 영화 정보 (Union 3개, `CastMember[]`, `Review[]` 포함) |

- `any` 타입 미사용
- 타입만 가져올 때 `import type` 사용

### 함수 (`utils/movie.ts`)

| 함수 | 매개변수 → 반환 | 예시 |
|-|-|-|
| `formatRuntime` | `number` → `string` | `169` → `"2시간 49분"` |
| `getAverageRating` | `Review[]` → `number` | 별점 5, 4, 4 → `4.3` (리뷰 없으면 `0`) |
| `getAgeRatingClass` | `AgeRating` → `string` | `"12세"` → `"bg-sky-600 text-white"` |

### 화면

- 등급 배지: `getAgeRatingClass` 결과를 템플릿 문자열 `className`에 적용
- 상영 상태 배지: 삼항 연산자로 `"상영중"`일 때만 노란색
- 상영 시간, 평균 평점: 함수 결과를 JSX `{}`로 표시
- 반복 카드(출연진, 리뷰, 추천 영화)는 과제 조건에 따라 `map` 없이 복사하여 작성
- 반응형: 모바일은 1열 / `sm`(640px~) 카드 3열 / `md`(768px~) 포스터와 정보 가로 배치
- 상단 메뉴 링크(`#synopsis`, `#cast`, `#reviews`)로 각 섹션 이동

---

## 🤖 AI 활용 내역

이 과제는 **AI 어시스턴트(Aside)의 도움을 받아** 진행했습니다.
프론트엔드 수업 내용을 충분히 따라가지 못한 상태에서, 수업 중 작성한 실습 코드(KANT CAFE 메뉴 예제)를 참고하며 단계별로 학습하는 방식으로 사용했습니다.

### 단계별 AI 활용 범위

| 단계 | AI가 도와준 부분 | 내가 직접 한 부분 |
|-|-|-|
| 과제 분석 | 노션 과제 내용 정리, 수업 코드와 과제 구조 비교, 단계별 가이드(md) 작성 | 가이드를 따라 진행 |
| STEP 1 환경 구성 | 명령어 안내, Vite·React·Tailwind 설정 설명, import 에러 원인 설명 | 프로젝트 생성, 설정 파일 수정, 에러 해결 |
| STEP 2 타입 설계 | 빈칸 가이드 제공, 작성한 코드 검토 | `types.ts` 직접 작성 |
| STEP 3 데이터 | 영화 4편 추천, 데이터 값 제공, 최종 `movies.ts` 전체 코드 제공 | 메인 영화 데이터 직접 작성 후 검토받음, 리뷰 작성자 지정 |
| STEP 4 함수 | 빈칸 가이드 제공, 오류 줄 지적과 개념 설명 | `utils/movie.ts` 함수 3개 직접 작성 및 수정 |
| STEP 5~6 컴포넌트 | 마감 시간 관계로 컴포넌트 7개와 `App.tsx` 코드 제공, 코드 줄별 설명 | 반복 카드(출연진·리뷰·추천 영화) 복사 작성, 코드 설명 학습 |

### AI에게 설명받아 학습한 개념

- Vite와 React의 역할, `vite.config.ts` 플러그인 설정, `@import "tailwindcss"`의 의미
- `.ts`와 `.tsx`의 차이, `types` / `data` / `utils` / `components` 폴더를 나누는 이유
- Union 타입과 객체 타입, 배열과 객체의 차이, `import type`
- `Math.floor`와 `%`로 시간 계산, `reduce`로 합계 구하기
- props 전달, 템플릿 문자열 `className`, 삼항 연산자, Tailwind 반응형 접두사(`sm:`, `md:`)

### 참고

- AI가 제공한 코드도 줄 단위 설명을 듣고 이해한 뒤 사용했습니다.
- 수정이 필요한 부분은 AI가 줄 번호와 개념만 짚어 주고, 가능한 부분은 직접 고쳤습니다.
