import Link from "next/link";

export default function Home() {
  return (
    <main className="p-12 max-w-2xl mx-auto leading-relaxed">
      <h1 className="text-4xl font-light tracking-tight">Nirusan Rajakulendran</h1>
      <p className="mt-2 text-lg text-muted">I make things to find out what’s possible.</p>

      <p className="mt-10">
        Somewhere above us, light that left a star before anyone had a name for it is still
        arriving. I think about that a lot.
      </p>
      <p className="mt-4">
        I came to Canada from Sri Lanka as a kid, and the first thing I learned here was how to
        look closely at a new place. I never really stopped. It’s why I carry a camera. A
        photograph is a way of saying: this moment happened, and it mattered.
      </p>
      <p className="mt-4">
        It’s also why I write science fiction. The best stories take the world as it is and ask
        what we could become. I’m working on a novel now, a few pages at a time.
      </p>
      <p className="mt-4">
        And it’s why I build. Mostly I build to learn. Something breaks, I figure out why, and I
        come out a little better than I went in. This site is one of those experiments.
      </p>
      <p className="mt-4">
        What ties it all together is people. I want to tell stories that bring people closer, and
        one day build a company that feels like home, for the people who work there as much as
        the people it serves.
      </p>
      <p className="mt-4">
        We’re the lucky inheritors of everything that came before us: billions of years of the
        universe arranging itself, and generations of people who pushed a little further than the
        ones before. I’d like to add something to that.
      </p>
      <p className="mt-4">If any of this resonates, say hello.</p>

      <div className="mt-6 flex gap-6">
        <Link href="/writing" className="underline decoration-line underline-offset-4 hover:text-accent">
          Writing
        </Link>
        <a href="mailto:rajakulendran.nirusan@gmail.com" className="underline decoration-line underline-offset-4 hover:text-accent">
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/nirusan-rajakulendran-a4a07226/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line underline-offset-4 hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/nrajakulendran"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line underline-offset-4 hover:text-accent"
        >
          GitHub
        </a>
      </div>
    </main>
  );
}