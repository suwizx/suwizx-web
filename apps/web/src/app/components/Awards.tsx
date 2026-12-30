export default function Awards() {
  return (
    <section className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold">Awards</h2>
      <ul className="flex flex-col gap-4">
        <li>
          <h3 className="font-semibold">
            Young Webmaster Camp 20 (YWC20), Web Programming Major
          </h3>
          <p>
            Selected top 20 of 273 for the Thai Webmaster Association bootcamp.
          </p>
        </li>
        <li>
          <h3 className="font-semibold">
            Top 8 of 151 Teams, Afterklass AI Hackathon Business Camp 6
          </h3>
          <p>
            Awarded Honorable Mention; co-developed O-Guard, an AI e-learning
            platform for out-of-school youth.
          </p>
        </li>
      </ul>
    </section>
  );
}
