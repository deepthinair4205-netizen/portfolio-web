// import Image from "next/image";

// const nav = [
//   { label: "About", href: "#about" },
//   { label: "Skills", href: "#skills" },
//   { label: "Projects", href: "#projects" },
//   { label: "Contact", href: "#contact" },
// ];

// const stats = [
//   { value: "1+", label: "Years Learning" },
//   { value: "5+", label: "Projects Built" },
//   { value: "10+", label: "Technologies" },
// ];

// const skillGroups = [
//   { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
//   { title: "Styling", items: ["Tailwind CSS", "Responsive Design", "Flexbox & Grid"] },
//   { title: "Tools", items: ["Git & GitHub", "VS Code", "npm", "Vercel"] },
// ];

// const projects = [
//   {
//     title: "Expense Tracker",
//     desc: "React app to add and track daily expenses with a clean card based UI.",
//     tech: ["React", "CSS"],
//     link: "#",
//   },
//   {
//     title: "Password Generator",
//     desc: "Generates strong random passwords with adjustable length and options.",
//     tech: ["React", "Hooks"],
//     link: "#",
//   },
//   {
//     title: "Blog Page",
//     desc: "Responsive blog listing page built with Next.js and Tailwind CSS.",
//     tech: ["Next.js", "Tailwind"],
//     link: "/blogs",
//   },
// ];

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
//       {/* Navbar */}
//       <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 backdrop-blur-lg">
//         <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
//           <a href="#" className="text-lg font-bold tracking-tight">
//             <span className="text-emerald-400">Deepthi.M</span>
//           </a>
//           <ul className="hidden gap-8 text-sm text-neutral-300 md:flex">
//             {nav.map((n) => (
//               <li key={n.href}>
//                 <a href={n.href} className="transition hover:text-emerald-400">
//                   {n.label}
//                 </a>
//               </li>
//             ))}
//           </ul>
//           <a
//             href="#contact"
//             className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400"
//           >
//             Hire Me
//           </a>
//         </nav>
//       </header>

//       {/* Hero */}
//       <section className="relative overflow-hidden">
//         <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
//         <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-12 px-6 py-20 md:flex-row md:py-28">
//           <div className="max-w-xl text-center md:text-left">
//             <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-medium text-emerald-400">
//               Available for opportunities
//             </span>
//             <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
//               Hi, I&apos;m <span className="text-emerald-400">Deepthi.M</span>
//             </h1>
//             <h2 className="mt-3 text-xl text-neutral-400 sm:text-2xl">
//               Frontend Developer | React &amp; Next.js
//             </h2>
//             <p className="mt-5 leading-relaxed text-neutral-400">
//               I build clean, fast and responsive websites with modern tools,
//               focused on great user experience.
//             </p>
//             <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
//               <a
//                 href="#projects"
//                 className="rounded-lg bg-emerald-500 px-7 py-3 font-semibold text-black transition hover:bg-emerald-400"
//               >
//                 View Projects
//               </a>
//               <a
//                 href="#contact"
//                 className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
//               >
//                 Contact Me
//               </a>
//             </div>
//           </div>

//           <div className="relative shrink-0">
//             <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-500 opacity-60 blur-xl" />
//             <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-neutral-900 bg-neutral-900 ring-2 ring-emerald-400 sm:h-80 sm:w-80">
//               <Image
//                 src="/Deepu.png"
//                 alt="Profile photo"
//                 fill
//                 sizes="320px"
//                 priority
//                 className="origin-[center_30%] scale-[1.12] object-cover object-top"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats */}
//       <section className="mx-auto max-w-6xl px-6">
//         <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-8">
//           {stats.map((s) => (
//             <div key={s.label} className="text-center">
//               <p className="text-3xl font-bold text-emerald-400 sm:text-4xl">{s.value}</p>
//               <p className="mt-1 text-xs text-neutral-400 sm:text-sm">{s.label}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* About */}
//       <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
//         <h2 className="text-3xl font-bold">
//           About <span className="text-emerald-400">Me</span>
//         </h2>
//         <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
//         <p className="mt-8 max-w-3xl leading-relaxed text-neutral-400">
//           Write a few lines about yourself here: who you are, your background,
//           what you are learning, and what kind of work you are looking for.
//           Keep it short, clear and honest.
//         </p>
//       </section>

//       {/* Skills */}
//       <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
//         <h2 className="text-3xl font-bold">
//           My <span className="text-emerald-400">Skills</span>
//         </h2>
//         <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
//         <div className="mt-10 grid gap-6 md:grid-cols-3">
//           {skillGroups.map((g) => (
//             <div
//               key={g.title}
//               className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/50"
//             >
//               <h3 className="mb-4 text-lg font-semibold">{g.title}</h3>
//               <div className="flex flex-wrap gap-2">
//                 {g.items.map((i) => (
//                   <span
//                     key={i}
//                     className="rounded-full bg-neutral-800 px-3 py-1 text-sm text-neutral-300"
//                   >
//                     {i}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Projects */}
//       <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
//         <h2 className="text-3xl font-bold">
//           My <span className="text-emerald-400">Projects</span>
//         </h2>
//         <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
//         <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {projects.map((p) => (
//             <article
//               key={p.title}
//               className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-emerald-400/50"
//             >
//               <h3 className="text-xl font-semibold">{p.title}</h3>
//               <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
//               <div className="mt-5 flex flex-wrap gap-2">
//                 {p.tech.map((t) => (
//                   <span
//                     key={t}
//                     className="rounded-md bg-emerald-400/10 px-2 py-1 text-xs text-emerald-400"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//               <a
//                 href={p.link}
//                 className="mt-5 text-sm font-medium text-emerald-400 transition group-hover:translate-x-1"
//               >
//                 View Project →
//               </a>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
//         <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent p-10 text-center sm:p-16">
//           <h2 className="text-3xl font-bold sm:text-4xl">
//             Let&apos;s work <span className="text-emerald-400">together</span>
//           </h2>
//           <p className="mx-auto mt-4 max-w-xl text-neutral-400">
//             Have a project in mind or want to say hello? My inbox is always open.
//           </p>
//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             <a
//               href="mailto:you@example.com"
//               className="rounded-lg bg-emerald-500 px-7 py-3 font-semibold text-black transition hover:bg-emerald-400"
//             >
//               Deepu@gmail.com
//             </a>
//             <a
//               href="https://github.com/Deepthi.M"
//               target="_blank"
//               rel="noreferrer"
//               className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
//             >
//               GitHub
//             </a>
//             <a
//               href="https://linkedin.com/in/Deepthi.M"
//               target="_blank"
//               rel="noreferrer"
//               className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
//             >
//               LinkedIn
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
//         © {new Date().getFullYear()} Deepthi . All rights reserved.
//       </footer>
//     </main>
//   );
// }

import Image from "next/image";

const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "1+", label: "Years Learning" },
  { value: "5+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
];

const skillGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { title: "Styling", items: ["Tailwind CSS", "Responsive Design", "Flexbox & Grid"] },
  { title: "Tools", items: ["Git & GitHub", "VS Code", "npm", "Vercel"] },
];

const projects = [
  {
    title: "Villa Agency",
    desc: "Responsive real estate website to browse and showcase villas and properties.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/villaagency.png",
    link: "#",
  },
  {
    title: "Mediplus",
    desc: "Clean and responsive medical website with services, doctors and appointment sections.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/Mediplus.png",
    link: "#",
  },
  {
    title: "Portfolio Website",
    desc: "My personal single page portfolio built with Next.js and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    image: "/Deepu%20porfolio%20website.png",
    link: "/",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight">
            <span className="text-emerald-400">Deepthi.M</span>
          </a>
          <ul className="hidden gap-8 text-sm text-neutral-300 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-emerald-400">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-12 px-6 py-20 md:flex-row md:py-28">
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-medium text-emerald-400">
              Available for opportunities
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
              Hi, I&apos;m <span className="text-emerald-400">Deepthi.M</span>
            </h1>
            <h2 className="mt-3 text-xl text-neutral-400 sm:text-2xl">
              Python Fullstack Developer
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-400">
              I build clean, fast and responsive websites with modern tools,
              focused on great user experience.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#projects"
                className="rounded-lg bg-emerald-500 px-7 py-3 font-semibold text-black transition hover:bg-emerald-400"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative shrink-0">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-500 opacity-60 blur-xl" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-neutral-900 bg-neutral-900 ring-2 ring-emerald-400 sm:h-80 sm:w-80">
              <Image
                src="/Deepu.png"
                alt="Profile photo"
                fill
                sizes="320px"
                priority
                className="origin-[center_30%] scale-[1.12] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-emerald-400 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-neutral-400 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">
          About <span className="text-emerald-400">Me</span>
        </h2>
        <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
        <p className="mt-8 max-w-3xl leading-relaxed text-neutral-400">
          Write a few lines about yourself here: who you are, your background,
          what you are learning, and what kind of work you are looking for.
          Keep it short, clear and honest.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <h2 className="text-3xl font-bold">
          My <span className="text-emerald-400">Skills</span>
        </h2>
        <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/50"
            >
              <h3 className="mb-4 text-lg font-semibold">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full bg-neutral-800 px-3 py-1 text-sm text-neutral-300"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">
          My <span className="text-emerald-400">Projects</span>
        </h2>
        <div className="mt-3 h-1 w-16 rounded bg-emerald-400" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-emerald-400/50"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-800">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-emerald-400/10 px-2 py-1 text-xs text-emerald-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  className="mt-5 text-sm font-medium text-emerald-400 transition group-hover:translate-x-1"
                >
                  View Project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Let&apos;s work <span className="text-emerald-400">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Have a project in mind or want to say hello? My inbox is always open.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:Deepu@gmail.com"
              className="rounded-lg bg-emerald-500 px-7 py-3 font-semibold text-black transition hover:bg-emerald-400"
            >
              Deepu@gmail.com
            </a>
            <a
              href="https://github.com/Deepthi.M"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/Deepthi.M"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-7 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Deepthi . All rights reserved.
      </footer>
    </main>
  );
}