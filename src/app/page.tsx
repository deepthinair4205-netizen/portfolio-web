
// import Link from "next/link";

// type Post = {
//   id: number;
//   title: string;
//   desc: string;
//   tag: string;
//   date: string;
//   image: string;
//   link: string;
// };

// const posts: Post[] = [
//   {
//     id: 1,
//     title: "Top 5 SEO Strategies to Boost Your Website Traffic in 2024",
//     desc: "Unlock the secrets to climbing search engine rankings and attracting more visitors.",
//     tag: "SEO Optimization",
//     date: "15 Jan 2024",
//     image: "https://picsum.photos/seed/seo/900/600",
//     link: "#",
//   },
//   {
//     id: 2,
//     title: "The Ultimate Guide to Engaging Your Audience on Social Media",
//     desc: "Learn how to grow and engage your audience.",
//     tag: "Social Media",
//     date: "20 Feb 2024",
//     image: "https://picsum.photos/seed/social/600/600",
//     link: "#",
//   },
//   {
//     id: 3,
//     title: "Creative Content Strategies for Businesses in 2024",
//     desc: "Fresh ideas to make your content stand out.",
//     tag: "Content Marketing",
//     date: "05 Mar 2024",
//     image: "https://picsum.photos/seed/content/600/600",
//     link: "#",
//   },
//   {
//     id: 4,
//     title: "Modern Web Design Trends You Need to Know in 2025",
//     desc: "Stay ahead of the curve with the latest UI/UX design trends.",
//     tag: "Web Design",
//     date: "10 Apr 2025",
//     image: "https://picsum.photos/seed/webdesign/800/500",
//     link: "#",
//   },
//   {
//     id: 5,
//     title: "Boost Your Online Store Sales with These Proven Tips",
//     desc: "Learn how to optimize your store experience for better conversions.",
//     tag: "E-Commerce",
//     date: "12 May 2025",
//     image: "https://picsum.photos/seed/ecommerce/800/500",
//     link: "#",
//   },
//   {
//     id: 6,
//     title: "How to Build a Strong Brand Identity in a Competitive Market",
//     desc: "Discover strategies to make your brand stand out and last.",
//     tag: "Branding",
//     date: "18 Jun 2025",
//     image: "https://picsum.photos/seed/branding/800/500",
//     link: "#",
//   },
// ];

// function Tag({ children }: { children: React.ReactNode }) {
//   return (
//     <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
//       {children}
//     </span>
//   );
// }

// function Arrow({ href }: { href: string }) {
//   return (
//     <Link
//       href={href}
//       aria-label="Read post"
//       className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 transition hover:bg-black hover:text-white"
//     >
//       ↗
//     </Link>
//   );
// }

// export default function Home() {
//   const [featured, side1, side2, ...rest] = posts;

//   return (
//     <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900">
//       <div className="mx-auto max-w-6xl space-y-6">
//         <h1 className="text-3xl font-bold">Blog</h1>

//         {/* Top section */}
//         <div className="grid gap-6 lg:grid-cols-2">
//           {/* Featured */}
//           <article className="rounded-2xl bg-white p-2 shadow-sm">
//             {/* eslint-disable-next-line @next/next/no-img-element */}
//             <img
//               src={featured.image}
//               alt={featured.title}
//               className="h-64 w-full rounded-xl object-cover sm:h-80"
//             />
//             <div className="p-5">
//               <div className="mb-3 flex items-center justify-between">
//                 <Tag>{featured.tag}</Tag>
//                 <span className="text-xs text-zinc-400">{featured.date}</span>
//               </div>
//               <h2 className="mb-2 text-xl font-bold">{featured.title}</h2>
//               <p className="text-sm text-zinc-500">{featured.desc}</p>
//               <div className="mt-4 flex justify-end">
//                 <Arrow href={featured.link} />
//               </div>
//             </div>
//           </article>

//           {/* Side cards */}
//           <div className="flex flex-col gap-6">
//             {[side1, side2].map((p) => (
//               <article
//                 key={p.id}
//                 className="flex flex-1 gap-4 rounded-2xl bg-white p-2 shadow-sm"
//               >
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={p.image}
//                   alt={p.title}
//                   className="min-h-40 w-36 shrink-0 self-stretch rounded-xl object-cover sm:w-44"
//                 />
//                 <div className="flex flex-1 flex-col justify-between gap-3 py-3 pr-3">
//                   <div>
//                     <div className="mb-3 flex items-center justify-between gap-2">
//                       <Tag>{p.tag}</Tag>
//                       <span className="text-xs text-zinc-400">{p.date}</span>
//                     </div>
//                     <h3 className="font-bold">{p.title}</h3>
//                   </div>
//                   <div className="flex justify-end">
//                     <Arrow href={p.link} />
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>

//         {/* Bottom grid */}
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {rest.map((p) => (
//             <article key={p.id} className="rounded-2xl bg-white p-2 shadow-sm">
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img
//                 src={p.image}
//                 alt={p.title}
//                 className="h-48 w-full rounded-xl object-cover"
//               />
//               <div className="p-4">
//                 <div className="mb-3 flex items-center justify-between">
//                   <Tag>{p.tag}</Tag>
//                   <span className="text-xs text-zinc-400">{p.date}</span>
//                 </div>
//                 <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
//                 <p className="text-sm text-zinc-500">{p.desc}</p>
//                 <div className="mt-4 flex justify-end">
//                   <Arrow href={p.link} />
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }




// import Link from "next/link";

// type Post = {
//   id: number;
//   title: string;
//   desc: string;
//   tag: string;
//   date: string;
//   image: string;
//   link: string;
// };

// const posts: Post[] = [
//   {
//     id: 1,
//     title: "Top 5 SEO Strategies to Boost Your Website Traffic in 2024",
//     desc: "Unlock the secrets to climbing search engine rankings and attracting more visitors.",
//     tag: "SEO Optimization",
//     date: "15 Jan 2024",
//     image: "https://picsum.photos/seed/seo/900/600",
//     link: "#",
//   },
//   {
//     id: 2,
//     title: "The Ultimate Guide to Engaging Your Audience on Social Media",
//     desc: "Learn how to grow and engage your audience.",
//     tag: "Social Media",
//     date: "20 Feb 2024",
//     image: "https://picsum.photos/seed/social/600/600",
//     link: "#",
//   },
//   {
//     id: 3,
//     title: "Creative Content Strategies for Businesses in 2024",
//     desc: "Fresh ideas to make your content stand out.",
//     tag: "Content Marketing",
//     date: "05 Mar 2024",
//     image: "https://picsum.photos/seed/content/600/600",
//     link: "#",
//   },
//   {
//     id: 4,
//     title: "Modern Web Design Trends You Need to Know in 2025",
//     desc: "Stay ahead of the curve with the latest UI/UX design trends.",
//     tag: "Web Design",
//     date: "10 Apr 2025",
//     image: "https://picsum.photos/seed/webdesign/800/500",
//     link: "#",
//   },
//   {
//     id: 5,
//     title: "Boost Your Online Store Sales with These Proven Tips",
//     desc: "Learn how to optimize your store experience for better conversions.",
//     tag: "E-Commerce",
//     date: "12 May 2025",
//     image: "https://picsum.photos/seed/ecommerce/800/500",
//     link: "#",
//   },
//   {
//     id: 6,
//     title: "How to Build a Strong Brand Identity in a Competitive Market",
//     desc: "Discover strategies to make your brand stand out and last.",
//     tag: "Branding",
//     date: "18 Jun 2025",
//     image: "https://picsum.photos/seed/branding/800/500",
//     link: "#",
//   },
// ];

// function Tag({ children }: { children: React.ReactNode }) {
//   return (
//     <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
//       {children}
//     </span>
//   );
// }

// function Arrow({ href }: { href: string }) {
//   return (
//     <Link
//       href={href}
//       aria-label="Read post"
//       className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 transition hover:bg-black hover:text-white"
//     >
//       ↗
//     </Link>
//   );
// }

// export default function Home() {
//   const [featured, side1, side2, ...rest] = posts;

//   return (
//     <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900">
//       <div className="mx-auto max-w-6xl space-y-6">
//         {/* Header */}
//         <header className="flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm">
//           <Link href="/" className="text-lg font-bold">
//             Deepthi
//           </Link>
//           <nav aria-label="Main">
//             <ul className="flex gap-6 text-sm text-zinc-500">
//               <li>
//                 <Link href="/" className="hover:text-black">
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#blog" className="hover:text-black">
//                   Blog
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#contact" className="hover:text-black">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </nav>
//         </header>

//         <h1 id="blog" className="pt-4 text-3xl font-bold">
//           Blog
//         </h1>

//         {/* Top section */}
//         <div className="grid gap-6 lg:grid-cols-2">
//           {/* Featured */}
//           <article className="rounded-2xl bg-white p-2 shadow-sm">
//             {/* eslint-disable-next-line @next/next/no-img-element */}
//             <img
//               src={featured.image}
//               alt={featured.title}
//               className="h-64 w-full rounded-xl object-cover sm:h-80"
//             />
//             <div className="p-5">
//               <div className="mb-3 flex items-center justify-between">
//                 <Tag>{featured.tag}</Tag>
//                 <span className="text-xs text-zinc-400">{featured.date}</span>
//               </div>
//               <h2 className="mb-2 text-xl font-bold">{featured.title}</h2>
//               <p className="text-sm text-zinc-500">{featured.desc}</p>
//               <div className="mt-4 flex justify-end">
//                 <Arrow href={featured.link} />
//               </div>
//             </div>
//           </article>

//           {/* Side cards */}
//           <div className="flex flex-col gap-6">
//             {[side1, side2].map((p) => (
//               <article
//                 key={p.id}
//                 className="flex flex-1 gap-4 rounded-2xl bg-white p-2 shadow-sm"
//               >
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={p.image}
//                   alt={p.title}
//                   className="min-h-40 w-36 shrink-0 self-stretch rounded-xl object-cover sm:w-44"
//                 />
//                 <div className="flex flex-1 flex-col justify-between gap-3 py-3 pr-3">
//                   <div>
//                     <div className="mb-3 flex items-center justify-between gap-2">
//                       <Tag>{p.tag}</Tag>
//                       <span className="text-xs text-zinc-400">{p.date}</span>
//                     </div>
//                     <h3 className="font-bold">{p.title}</h3>
//                   </div>
//                   <div className="flex justify-end">
//                     <Arrow href={p.link} />
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>

//         {/* Bottom grid */}
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {rest.map((p) => (
//             <article key={p.id} className="rounded-2xl bg-white p-2 shadow-sm">
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img
//                 src={p.image}
//                 alt={p.title}
//                 className="h-48 w-full rounded-xl object-cover"
//               />
//               <div className="p-4">
//                 <div className="mb-3 flex items-center justify-between">
//                   <Tag>{p.tag}</Tag>
//                   <span className="text-xs text-zinc-400">{p.date}</span>
//                 </div>
//                 <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
//                 <p className="text-sm text-zinc-500">{p.desc}</p>
//                 <div className="mt-4 flex justify-end">
//                   <Arrow href={p.link} />
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }



// import Link from "next/link";

// type Post = {
//   id: number;
//   title: string;
//   desc: string;
//   tag: string;
//   date: string;
//   image: string;
//   link: string;
// };

// const posts: Post[] = [
//   {
//     id: 1,
//     title: "Top 5 SEO Strategies to Boost Your Website Traffic in 2024",
//     desc: "Unlock the secrets to climbing search engine rankings and attracting more visitors.",
//     tag: "SEO Optimization",
//     date: "15 Jan 2024",
//     image: "https://picsum.photos/seed/seo/900/600",
//     link: "#",
//   },
//   {
//     id: 2,
//     title: "The Ultimate Guide to Engaging Your Audience on Social Media",
//     desc: "Learn how to grow and engage your audience.",
//     tag: "Social Media",
//     date: "20 Feb 2024",
//     image: "https://picsum.photos/seed/social/600/600",
//     link: "#",
//   },
//   {
//     id: 3,
//     title: "Creative Content Strategies for Businesses in 2024",
//     desc: "Fresh ideas to make your content stand out.",
//     tag: "Content Marketing",
//     date: "05 Mar 2024",
//     image: "https://picsum.photos/seed/content/600/600",
//     link: "#",
//   },
//   {
//     id: 4,
//     title: "Modern Web Design Trends You Need to Know in 2025",
//     desc: "Stay ahead of the curve with the latest UI/UX design trends.",
//     tag: "Web Design",
//     date: "10 Apr 2025",
//     image: "https://picsum.photos/seed/webdesign/800/500",
//     link: "#",
//   },
//   {
//     id: 5,
//     title: "Boost Your Online Store Sales with These Proven Tips",
//     desc: "Learn how to optimize your store experience for better conversions.",
//     tag: "E-Commerce",
//     date: "12 May 2025",
//     image: "https://picsum.photos/seed/ecommerce/800/500",
//     link: "#",
//   },
//   {
//     id: 6,
//     title: "How to Build a Strong Brand Identity in a Competitive Market",
//     desc: "Discover strategies to make your brand stand out and last.",
//     tag: "Branding",
//     date: "18 Jun 2025",
//     image: "https://picsum.photos/seed/branding/800/500",
//     link: "#",
//   },
// ];

// function Tag({ children }: { children: React.ReactNode }) {
//   return (
//     <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
//       {children}
//     </span>
//   );
// }

// function Arrow({ href }: { href: string }) {
//   return (
//     <Link
//       href={href}
//       aria-label="Read post"
//       className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 transition hover:bg-black hover:text-white"
//     >
//       ↗
//     </Link>
//   );
// }

// export default function Home() {
//   const [featured, side1, side2, ...rest] = posts;

//   return (
//     <main className="min-h-screen bg-zinc-100 px-4 pb-10 text-zinc-900">
//       <div className="mx-auto max-w-6xl space-y-6">
//         {/* Header */}
//         <header className="sticky top-0 z-10 -mx-4 bg-zinc-100 px-4 pt-4 pb-2">
//           <div className="flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm">
//             <a href="#home" className="text-lg font-bold">
//               Deepthi
//             </a>
//             <nav aria-label="Main">
//               <ul className="flex gap-6 text-sm text-zinc-500">
//                 <li>
//                   <a href="#home" className="hover:text-black">
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#blog" className="hover:text-black">
//                     Blog
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#contact" className="hover:text-black">
//                     Contact
//                   </a>
//                 </li>
//               </ul>
//             </nav>
//           </div>
//         </header>

//         {/* Home */}
//         <section
//           id="home"
//           className="scroll-mt-28 rounded-2xl bg-white p-8 shadow-sm sm:p-12"
//         >
//           <Tag>Frontend Developer</Tag>
//           <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
//             Hi, I&apos;m Deepthi
//           </h1>
//           <p className="mt-4 max-w-xl text-zinc-500">
//             I build clean web apps with React, Next.js and Tailwind. Read my
//             latest posts below.
//           </p>
//         </section>

//         {/* Blog */}
//         <section id="blog" className="scroll-mt-28 space-y-6">
//           <h2 className="pt-4 text-3xl font-bold">Blog</h2>

//           {/* Top section */}
//           <div className="grid gap-6 lg:grid-cols-2">
//             {/* Featured */}
//             <article className="rounded-2xl bg-white p-2 shadow-sm">
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img
//                 src={featured.image}
//                 alt={featured.title}
//                 className="h-64 w-full rounded-xl object-cover sm:h-80"
//               />
//               <div className="p-5">
//                 <div className="mb-3 flex items-center justify-between">
//                   <Tag>{featured.tag}</Tag>
//                   <span className="text-xs text-zinc-400">{featured.date}</span>
//                 </div>
//                 <h3 className="mb-2 text-xl font-bold">{featured.title}</h3>
//                 <p className="text-sm text-zinc-500">{featured.desc}</p>
//                 <div className="mt-4 flex justify-end">
//                   <Arrow href={featured.link} />
//                 </div>
//               </div>
//             </article>

//             {/* Side cards */}
//             <div className="flex flex-col gap-6">
//               {[side1, side2].map((p) => (
//                 <article
//                   key={p.id}
//                   className="flex flex-1 gap-4 rounded-2xl bg-white p-2 shadow-sm"
//                 >
//                   {/* eslint-disable-next-line @next/next/no-img-element */}
//                   <img
//                     src={p.image}
//                     alt={p.title}
//                     className="min-h-40 w-36 shrink-0 self-stretch rounded-xl object-cover sm:w-44"
//                   />
//                   <div className="flex flex-1 flex-col justify-between gap-3 py-3 pr-3">
//                     <div>
//                       <div className="mb-3 flex items-center justify-between gap-2">
//                         <Tag>{p.tag}</Tag>
//                         <span className="text-xs text-zinc-400">{p.date}</span>
//                       </div>
//                       <h3 className="font-bold">{p.title}</h3>
//                     </div>
//                     <div className="flex justify-end">
//                       <Arrow href={p.link} />
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>

//           {/* Bottom grid */}
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {rest.map((p) => (
//               <article key={p.id} className="rounded-2xl bg-white p-2 shadow-sm">
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={p.image}
//                   alt={p.title}
//                   className="h-48 w-full rounded-xl object-cover"
//                 />
//                 <div className="p-4">
//                   <div className="mb-3 flex items-center justify-between">
//                     <Tag>{p.tag}</Tag>
//                     <span className="text-xs text-zinc-400">{p.date}</span>
//                   </div>
//                   <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
//                   <p className="text-sm text-zinc-500">{p.desc}</p>
//                   <div className="mt-4 flex justify-end">
//                     <Arrow href={p.link} />
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* Contact */}
//         <section
//           id="contact"
//           className="scroll-mt-28 rounded-2xl bg-black p-8 text-white shadow-sm"
//         >
//           <h2 className="mb-2 text-2xl font-bold">Contact</h2>
//           <p className="mb-4 text-sm text-zinc-400">Send me a message:</p>
//           <a href="mailto:deepthinair@gmail.com" className="text-sm underline">
//             deepthinair@gmail.com
//           </a>
//         </section>

//         <footer className="py-4 text-center text-sm text-zinc-400">
//           © {new Date().getFullYear()} Deepthi
//         </footer>
//       </div>
//     </main>
//   );
// }




import { posts } from "@/data/posts";
import Link from "next/link";
// import { posts } from "../data/posts";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
      {children}
    </span>
  );
}

function Arrow({ href }: { href: string }) {
  return (
    <Link
      href={href}
      aria-label="Read post"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 transition hover:bg-black hover:text-white"
    >
      ↗
    </Link>
  );
}

export default function Home() {
  const [featured, side1, side2, ...rest] = posts;

  return (
    <main className="min-h-screen bg-zinc-100 px-4 pb-10 text-zinc-900">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="sticky top-0 z-10 -mx-4 bg-zinc-100 px-4 pt-4 pb-2">
          <div className="flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm">
            <a href="#home" className="text-lg font-bold">
              Deepthi
            </a>
            <nav aria-label="Main">
              <ul className="flex gap-6 text-sm text-zinc-500">
                <li>
                  <a href="#home" className="hover:text-black">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#blog" className="hover:text-black">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-black">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Home */}
        <section
          id="home"
          className="scroll-mt-28 rounded-2xl bg-white p-8 shadow-sm sm:p-12"
        >
          <Tag>Frontend Developer</Tag>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            Hi, I&apos;m Deepthi
          </h1>
          <p className="mt-4 max-w-xl text-zinc-500">
            I build clean web apps with React, Next.js and Tailwind. Read my
            latest posts below.
          </p>
        </section>

        {/* Blog */}
        <section id="blog" className="scroll-mt-28 space-y-6">
          <h2 className="pt-4 text-3xl font-bold">Blog</h2>

          {/* Top section */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Featured */}
            <article className="rounded-2xl bg-white p-2 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.title}
                className="h-64 w-full rounded-xl object-cover sm:h-80"
              />
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Tag>{featured.tag}</Tag>
                  <span className="text-xs text-zinc-400">{featured.date}</span>
                </div>
                <h3 className="mb-2 text-xl font-bold">{featured.title}</h3>
                <p className="text-sm text-zinc-500">{featured.desc}</p>
                <div className="mt-4 flex justify-end">
                  <Arrow href={`/blog/${featured.id}`} />
                </div>
              </div>
            </article>

            {/* Side cards */}
            <div className="flex flex-col gap-6">
              {[side1, side2].map((p) => (
                <article
                  key={p.id}
                  className="flex flex-1 gap-4 rounded-2xl bg-white p-2 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="min-h-40 w-36 shrink-0 self-stretch rounded-xl object-cover sm:w-44"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-3 py-3 pr-3">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <Tag>{p.tag}</Tag>
                        <span className="text-xs text-zinc-400">{p.date}</span>
                      </div>
                      <h3 className="font-bold">{p.title}</h3>
                    </div>
                    <div className="flex justify-end">
                      <Arrow href={`/blog/${p.id}`} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <article key={p.id} className="rounded-2xl bg-white p-2 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-48 w-full rounded-xl object-cover"
                />
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <Tag>{p.tag}</Tag>
                    <span className="text-xs text-zinc-400">{p.date}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
                  <p className="text-sm text-zinc-500">{p.desc}</p>
                  <div className="mt-4 flex justify-end">
                    <Arrow href={`/blog/${p.id}`} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-28 rounded-2xl bg-black p-8 text-white shadow-sm"
        >
          <h2 className="mb-2 text-2xl font-bold">Contact</h2>
          <p className="mb-4 text-sm text-zinc-400">Send me a message:</p>
          <a href="mailto:deepthinair@gmail.com" className="text-sm underline">
            deepthinair@gmail.com
          </a>
        </section>

        <footer className="py-4 text-center text-sm text-zinc-400">
          © {new Date().getFullYear()} Deepthi M
        </footer>
      </div>
    </main>
  );
}