export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-extrabold tracking-widest text-amber-400">
          MOVIE PICK
        </h1>
        <nav className="flex gap-4 text-sm">
          <a href="#synopsis" className="hover:text-amber-400">
            소개
          </a>
          <a href="#cast" className="hover:text-amber-400">
            출연진
          </a>
          <a href="#reviews" className="hover:text-amber-400">
            리뷰
          </a>
        </nav>
      </div>
    </header>
  );
}
