import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
   url: "https://itsreallysage.fyi/",
   title: "It's Really Sage",
description: "A blog about all things green and all things tech, from greener everyday habits to tech tips and tools worth trying.",
    author: "Dera A",
    profile: "https://satna.ing",
    ogImage: "default-og.jpg",
    lang: "en",
   timezone: "America/Chicago",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/satnaing/astro-paper/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
   {
  name: "github",
  url: "https://github.com/codetaru",
  linkTitle: "Code Taru on GitHub",
},
    { name: "linkedin", url: "https://www.linkedin.com/in/derricka-allen-886668218/", linkTitle: "Derricka Allen on LinkedIn", },
    {
  name: "instagram",
  url: "https://www.instagram.com/code.taru/",
  linkTitle: "@code.taru — my tech page on Instagram",
},
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
