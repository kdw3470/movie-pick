import type { CastMember } from "../types";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section id="cast">
      <h3 className="text-xl font-bold">출연진</h3>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[0].name}</p>
          <p className="text-sm text-slate-400">{cast[0].role}</p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[1].name}</p>
          <p className="text-sm text-slate-400">{cast[1].role}</p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[2].name}</p>
          <p className="text-sm text-slate-400">{cast[2].role}</p>
        </div>
      </div>
    </section>
  );
}
