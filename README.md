# Akshat Agarwal

This is the code for my portfolio, [imakshat.com](https://imakshat.com).

I study IT at VIT Vellore and lead development at Sstudize Labs. I work mostly on backends and systems, and I like figuring out what happens after you press the button. The site is built around that: press it, then follow one request down the page.

## Where I work

- **Sstudize Labs**, Software Development Lead. I led the rebuild of the learning platform into something quick that grows by itself when students pile in.
- **Samsung PRISM**, R&D intern. I work on browser agents that keep going when a page changes, and compare ones that read the code with ones that look at the screen.
- **DigiTruce**, AI/LLM engineering intern, October to December 2026. I built an internal automation platform on my own, with long jobs that carry on where they stopped if they get cut off.
- **Metis Intellisystems**, AI developer intern, May to June 2026. I built a pipeline that cleans up bank transactions and works out what each one was for.

## Things I've made

- [Campus Helpdesk](https://github.com/imakshat27/campus-helpdesk): answers campus questions, and cites its source every time
- Klynt: self-hosted trading, with a safety check on every order (still building it, practice money only)
- [PacketSim](https://github.com/imakshat27/CN-Sim): a network lab on Linux routers, where you cut a cable and the packets find another way
- [Drop](https://droppp.tech): a weekly show for things students at VIT build
- [Orbit](https://github.com/imakshat27/personal-dash): my files, notes, calendar and site stats in one place
- [Flick](https://github.com/imakshat27/flick-releases): a shared disposable camera for parties
- [BankStatementRAG](https://github.com/imakshat27/bank-statement-rag): ask your bank statement a question, on your own machine

## What I use

TypeScript, Node.js, PostgreSQL, Redis, React, Next.js, Python, Supabase and Docker. The site shows where I used each one.

## Running this site

It's a static Next.js site with a canvas behind the page and Lenis for scrolling.

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `out/`. Pushing to `main` deploys it through Cloudflare Pages.

- `components/` holds one file per section of the page.
- `lib/story/` holds the animation, the project toys and the GitHub year.
- `lib/github.ts` reads my public contributions once per build, so the numbers update with each deployment.

## Say hello

[agarwalakshat2710@gmail.com](mailto:agarwalakshat2710@gmail.com), [LinkedIn](https://linkedin.com/in/imakshat27) or [X](https://x.com/imakshat_27)
