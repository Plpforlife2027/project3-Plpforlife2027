const DETAILS = [
  ["School", "Pace University"],
  ["Major", "BS in Game Development"],
  ["Graduating", "December 2027"],
  ["Email", "benny.lgonzalez20@gmail.com"],
  ["Looking for", "Software engineering and game development internships"],
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-content">
        <h2 className="section-title">About Me</h2>
        <div className="about-text">
          <p className="about-lead">
            I'm a Game Development student at Pace University in New York City. I like the
            parts of games you don't see: the networking that makes a match feel instant,
            and the AI that decides the next move.
          </p>
          <p>
            Lately I've built an online multiplayer game in C#, a chess AI in C++, a
            model in Python that predicts how busy the subway will be, a Minecraft mod in
            Java that teaches kids to code, and a web app in TypeScript that shows everyday
            routines one step at a time. I test each one, and I write down what I found,
            including what didn't work.
          </p>
        </div>
        <dl className="about-details">
          {DETAILS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
