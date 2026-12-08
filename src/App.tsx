import { movies } from "./data/movies";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";

function App() {
  const mainMovie = movies[0];
  const recommended = movies.slice(1);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <main className="mx-auto max-w-5xl space-y-14 px-6 py-10">
        <MovieInfo movie={mainMovie} />
        <Synopsis synopsis={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommended} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
