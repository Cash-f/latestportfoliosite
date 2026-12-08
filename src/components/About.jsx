import React from "react";

const timeline = [
  {
    year: "2026",
    text: "Led a university team project, planning in Jira and Trello and handling version control in GitHub Desktop.",
  },
  {
    year: "2025",
    text: "Modelled hard-surface hero assets, wrote Python and gameplay scripts, and started experimenting with LLMs for procedural content.",
  },
  {
    year: "2024",
    text: "Started game development at UCNL, and specialised in technical art.",
  },
  {
    year: "2023",
    text: "Begun learning more about game development and building knowledge in basic programming.",
  },
  {
    year: "2022",
    text: "Made a solo Unreal Engine 5 project, with the game logic in Blueprints.",
  },
];

const tools = [
  { label: "Engine", items: "Unreal Engine 5" },
  {
    label: "Art",
    items: "Blender, Houdini, Gaea, Substance Designer and Painter",
  },
  { label: "Code", items: "Visual Studio, VS Code, Git and Git LFS" },
];

const About = ({ className = "" }) => {
  return (
    <section id="about" className={className}>
      <div className="flex flex-wrap gap-x-16 gap-y-10">
        <div className="flex-[1_1_300px]">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4">
            I’m a technical artist working on shaders, procedural tools and
            scene performance.
          </p>

          <dl className="mt-8 space-y-3">
            {tools.map((group) => (
              <div key={group.label} className="flex gap-6">
                <dt className="w-14 shrink-0 text-neutral-lighter">
                  {group.label}
                </dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="flex-[1_1_420px] space-y-6">
          {timeline.map((entry) => (
            <li key={entry.year} className="flex gap-6">
              <span className="w-12 shrink-0 text-neutral-lighter">
                {entry.year}
              </span>
              <p>{entry.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default About;
