
import Link from "next/link";

export const metadata = {
  title: "About | Ship Streak",
  description:
    "A community of developers building in public, sharing progress and growing together.",
};

const principles = [
  {
    number: "01",
    title: "Progress over perfection.",
    description:
      "You don&apos;t need to build something extraordinary every day. A small improvement, a fixed bug or a new idea is progress worth sharing.",
  },
  {
    number: "02",
    title: "Consistency over motivation.",
    description:
      "Motivation comes and goes. Building a habit of showing up helps you keep moving, even on ordinary days.",
  },
  {
    number: "03",
    title: "Building over talking.",
    description:
      "Ideas are great. Turning them into something real and sharing the journey is even better.",
  },
  {
    number: "04",
    title: "Community over competition.",
    description:
      "Learn from other builders, share knowledge and celebrate progress together.",
  },
];

const steps = [
  {
    number: "01",
    title: "Show up",
    description:
      "Make time to work on something. It could be a project, a new skill or a small improvement.",
  },
  {
    number: "02",
    title: "Post a log",
    description:
      "Share a short update about what you built. One line is enough to make your progress visible.",
  },
  {
    number: "03",
    title: "Track your streak",
    description:
      "Keep track of your consistency, with timezone and rest-day support.",
  },
  {
    number: "04",
    title: "Grow together",
    description:
      "Explore public profiles, discover what others are building and celebrate their progress.",
  },
];

function SectionLabel({
  children,
  className = "text-green",
}: {
  children: string;
  className?: string;
}) {
  return (
    <p className={`mb-5 text-xs font-bold uppercase tracking-[0.2em] ${className}`}>
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <div className="relative left-1/2 -mt-10 -mb-10 w-screen -translate-x-1/2 overflow-hidden">

      {/* HERO */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="inline-block border-2 border-ink px-3 py-2 text-xs font-bold uppercase tracking-wider">
            The Ship Streak Manifesto
          </span>

          <h1 className="mt-9 text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
            LESS TALK.
            <br />
            <span className="text-green">MORE SHIPPING.</span>
            <br />
            EVERY DAY.
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t-2 border-ink pt-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-xl leading-9 text-ink/75">
              A community for people who love building things.
              A place to share your progress, stay consistent
              and see what others are creating.
            </p>

            <Link
              href="/log"
              className="w-fit shrink-0 border-2 border-ink bg-sun px-7 py-4 font-bold transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#10241a]"
            >
              Start your streak →
            </Link>
          </div>
        </div>
      </section>

      {/* MANIFESTO STATEMENT */}
      <section className="bg-green px-5 py-20 text-white sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel className="text-sun">
            Our simple belief
          </SectionLabel>

          <h2 className="max-w-5xl text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            You don&apos;t have to build something big every day.
            Just make sure you build something.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80">
            A line of code. A fixed bug. A new feature.
            A lesson learned. Every small step counts.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-white px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <SectionLabel>01 / Why we started</SectionLabel>

            <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Starting is easy.
              <br />
              Staying consistent is hard.
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-5 text-lg leading-8 text-ink/75">
            <p>
              Every developer has ideas, side projects and new
              technologies they want to explore. We start with
              excitement, but keeping that momentum going is
              where things get difficult.
            </p>

            <p>
              Sometimes we spend weeks building something
              without sharing a single update. Sometimes we
              overlook the small improvements we make every day.
            </p>

            <p className="font-bold text-ink">
              We wanted to create a place where progress becomes
              visible and showing up becomes a habit.
            </p>

            <p>That&apos;s why we built Ship Streak.</p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>02 / What we believe</SectionLabel>

          <h2 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            The principles behind every streak.
          </h2>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {principles.map((item, index) => (
              <article
                key={item.number}
                className={`border-2 border-ink p-7 sm:p-10 ${
                  index === 0 ? "bg-sun" : "bg-white"
                } transition hover:-translate-y-1 hover:shadow-[5px_5px_0_#10241a]`}
              >
                <span className="text-5xl font-extrabold text-green">
                  {item.number}
                </span>

                <h3 className="mt-8 text-2xl font-extrabold sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-ink/75">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-green px-5 py-20 text-white sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel className="text-sun">
            03 / How it works
          </SectionLabel>

          <h2 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Four steps. One simple habit.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
            No complicated workflows. Just build, share,
            track your progress and keep going.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-t border-white/30 pt-8"
              >
                <span className="text-5xl font-extrabold text-sun">
                  {step.number}
                </span>

                <h3 className="mt-7 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILD IN PUBLIC */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <SectionLabel>04 / Built in public</SectionLabel>

            <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Not just building a product. Building together.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-ink/75">
              Ship Streak is the Build Season 1 project of
              Developia Build In Public.
            </p>

            <p className="mt-5 text-lg leading-8 text-ink/75">
              It&apos;s an opportunity for developers and creators
              to collaborate and build a real product in the
              open. Design, writing, testing and code all
              contribute to the journey.
            </p>

            <div className="mt-8 border-l-4 border-sun bg-white p-6">
              <p className="text-2xl font-extrabold">
                Built openly.
                <br />
                Improved together.
              </p>
            </div>

            <a
              href="https://build.aidevelopia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-fit border-b-2 border-green pb-1 font-bold hover:text-green"
            >
              Explore Developia →
            </a>
          </div>
        </div>
      </section>

      {/* CONTRIBUTION */}
      <section className="bg-white px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>05 / Get involved</SectionLabel>

          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            You don&apos;t have to be an expert to be part of this.
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/70">
            Whether you&apos;re a developer, designer, tester or
            someone with an idea, there&apos;s room to contribute.
            Good products are built by people bringing different
            skills and perspectives together.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://github.com/AiDevelopia/ship-streak"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-ink bg-green px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#10241a]"
            >
              Explore on GitHub →
            </a>

            <a
              href="https://github.com/AiDevelopia/ship-streak/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-ink px-7 py-4 font-bold transition hover:bg-sun"
            >
              Contribution guide →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-sun px-5 py-24 text-center sm:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Your journey starts here
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight sm:text-7xl">
            There&apos;s room for you here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-ink/75">
            Start small. Stay consistent. Keep shipping.
            Your next streak starts with one log.
          </p>

          <Link
            href="/log"
            className="mt-9 inline-flex border-2 border-ink bg-green px-9 py-4 font-bold text-white transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#10241a]"
          >
            Post your first log →
          </Link>
        </div>
      </section>
    </div>
  );
}
