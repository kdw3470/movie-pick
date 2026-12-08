type Props = {
  synopsis: string;
};

export default function Synopsis({ synopsis }: Props) {
  return (
    <section id="synopsis">
      <h3 className="text-xl font-bold">줄거리</h3>
      <p className="mt-3 leading-relaxed text-slate-300">{synopsis}</p>
    </section>
  );
}
