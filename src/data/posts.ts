export type Post = {
  id: number;
  title: string;
  desc: string;
  tag: string;
  date: string;
  image: string;
};

export const posts: Post[] = [
  {
    id: 1,
    title: "Top 5 SEO Strategies to Boost Your Website Traffic in 2024",
    desc: "Unlock the secrets to climbing search engine rankings and attracting more visitors.",
    tag: "SEO Optimization",
    date: "15 Jan 2024",
    image: "https://picsum.photos/seed/seo/900/600",
  },
  {
    id: 2,
    title: "The Ultimate Guide to Engaging Your Audience on Social Media",
    desc: "Learn how to grow and engage your audience.",
    tag: "Social Media",
    date: "20 Feb 2024",
    image: "https://picsum.photos/seed/social/600/600",
  },
  {
    id: 3,
    title: "Creative Content Strategies for Businesses in 2024",
    desc: "Fresh ideas to make your content stand out.",
    tag: "Content Marketing",
    date: "05 Mar 2024",
    image: "https://picsum.photos/seed/content/600/600",
  },
  {
    id: 4,
    title: "Modern Web Design Trends You Need to Know in 2025",
    desc: "Stay ahead of the curve with the latest UI/UX design trends.",
    tag: "Web Design",
    date: "10 Apr 2025",
    image: "https://picsum.photos/seed/webdesign/800/500",
  },
  {
    id: 5,
    title: "Boost Your Online Store Sales with These Proven Tips",
    desc: "Learn how to optimize your store experience for better conversions.",
    tag: "E-Commerce",
    date: "12 May 2025",
    image: "https://picsum.photos/seed/ecommerce/800/500",
  },
  {
    id: 6,
    title: "How to Build a Strong Brand Identity in a Competitive Market",
    desc: "Discover strategies to make your brand stand out and last.",
    tag: "Branding",
    date: "18 Jun 2025",
    image: "https://picsum.photos/seed/branding/800/500",
  },
];