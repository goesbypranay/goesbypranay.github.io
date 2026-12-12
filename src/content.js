import { asmrWorld, coconut, financialFire, relaxingPage } from './project-evidence.js';

export const projects = [
  {
    id: 'relaxing-page',
    title: 'Relaxing Page',
    role: 'Facebook publishing · 2025',
    summary: 'A Facebook page I ran from my phone. It recorded 20 million views between 5 February and 4 March 2025, almost all from Reels.',
    work: 'I edited and published third-party clips and tracked their performance in Facebook Insights. That 28-day window showed 240,653 interactions, and the page had 17,764 followers at the time. The earnings dashboard showed $0.00 for that window.',
    stack: ['Facebook Reels', 'Short-form editing', 'Facebook Insights'],
    media: relaxingPage,
  },
  {
    id: 'asmr-world',
    title: 'ASMR World',
    role: 'Facebook publishing · 2026',
    summary: 'I started this Facebook page around April 2026. Its Insights dashboard showed one million views in a 28-day period.',
    work: 'I handled publishing and followed engagement in Facebook Insights. That 28-day report showed 17.1K content interactions and 4.3K follows. A separate dashboard snapshot recorded 406.6K views and 1.5K net followers.',
    stack: ['Facebook Reels', 'Social media management', 'Audience analytics'],
    media: asmrWorld,
  },
  {
    id: 'coconut-youtube',
    title: 'Coconut',
    role: 'YouTube publishing · 2025',
    summary: 'I ran a YouTube channel that passed 3,000 subscribers. One 28-day Studio report showed around 120,000 views and 5,400 hours of watch time.',
    work: 'I edited third-party clips, handled uploads, and wrote titles and made thumbnails. I used YouTube Studio to see what people clicked, how long they watched, and which countries they watched from.',
    stack: ['YouTube Studio', 'Video publishing', 'Titles and thumbnails', 'Audience analytics'],
    media: coconut,
  },
  {
    id: 'instagram-reels',
    title: 'Instagram Reels',
    role: 'Instagram publishing',
    summary: 'Several Reels I published on Instagram went viral, with individual clips reaching hundreds of thousands of views.',
    work: 'I chose clips, edited them into short videos, and published them as Reels.',
    stack: ['Instagram Reels', 'Short-form editing', 'Social publishing'],
  },
  {
    id: 'financial-fire',
    title: 'Financial Fire',
    role: 'Personal blog · 2025',
    summary: 'A small finance blog I published on my own domain. It was where I learned what goes into running a site beyond writing the posts.',
    work: 'I set up the domain, wrote seven posts, monitored how the site appeared in Google Search, and worked through the AdSense review process. I eventually stopped updating the blog because it earned very little.',
    stack: ['Blog writing', 'Web publishing', 'Search Console', 'AdSense'],
    media: financialFire,
  },
];

export const skills = [
  {
    name: 'Social media management',
    description: 'I’ve managed my own Facebook pages, Instagram Reels, and a YouTube channel. I handled what to publish, the edits, the uploads, and checked how posts performed.',
  },
  {
    name: 'Short-form video editing',
    description: 'I choose clips, edit them into short videos, and publish them on Facebook and Instagram.',
  },
  {
    name: 'YouTube publishing',
    description: 'I’ve written titles, made thumbnails, and managed uploads. I use YouTube Studio to review impressions, click-through rate, and average view duration.',
  },
  {
    name: 'Audience analytics',
    description: 'I use Facebook Insights and YouTube Studio to compare reach, interactions, follows, watch time, and audience geography across reporting periods.',
  },
  {
    name: 'Blog writing & web publishing',
    description: 'I’ve written and formatted posts, set up a domain, customised a Blogger theme, and worked with WordPress.',
  },
  {
    name: 'Search & monetisation tools',
    description: 'I use Search Console to check search queries, clicks, and impressions. I’ve submitted a site for AdSense review and used its earnings and performance reports.',
  },
  {
    name: 'Browser JavaScript',
    description: 'DOM events, text selection, live previews, and browser-side interactions.',
  },
  {
    name: 'Web interfaces',
    description: 'Semantic HTML, responsive CSS, and layouts that adapt from phone to desktop.',
  },
  {
    name: 'Build & deployment',
    description: 'Git, Vite, GitHub Pages, and Vercel. I use them to build, deploy, and update static sites.',
  },
];


export const profiles = [
  { name: 'Instagram', handle: '@goesbypranay', url: 'https://www.instagram.com/goesbypranay/' },
  { name: 'Reddit', handle: 'Open Reddit', url: 'https://www.reddit.com/user/pranay624/' },
  { name: 'Facebook', handle: 'View page', url: 'https://www.facebook.com/bypranay' },
  { name: 'X (Twitter)', handle: 'View profile', url: 'https://x.com/prana_y_' },
  { name: 'LinkedIn', handle: 'View profile', url: 'https://www.linkedin.com/in/pranay-kumar-88b912325/' },
  { name: 'GitHub', handle: 'Open GitHub', url: 'https://github.com/goesbypranay' },
  { name: 'Threads', handle: 'Open Threads', url: 'https://www.threads.com/@goesbypranay' },
  { name: 'Telegram', handle: 'Open Group', url: 'https://t.me/bypranay' },
  { name: 'Discord', handle: 'bypranay', action: 'copy' },
  { name: 'WhatsApp', action: 'notice', message: 'I’m not available on WhatsApp right now. Thanks for understanding!' },
  { name: 'Bluesky', handle: 'View Bluesky profile', url: 'https://bsky.app/profile/bypranay.bsky.social' },
  { name: 'Substack', handle: 'Open Substack', url: 'https://substack.com/@goesbypranay' },

];
