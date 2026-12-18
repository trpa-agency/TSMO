/* TSMO Plan site settings. Edit this file to change links, dates, documents, images, or the contact.
   Page copy lives in index.html. */
window.SITE_CONFIG = {
  links: {
    rtp: "https://www.trpa.gov/rtp2050",
    enews: "https://trpa.us16.list-manage.com/subscribe?u=b26c7f3adb1089139f279e52b&id=fac4f2dcd8",
    trpa: "https://www.trpa.gov",
    trpaContact: "https://www.trpa.gov/contact/"
  },

  /* Plan documents, in page order.
     To publish one, set url to the PDF link (or a repo path such as "assets/docs/memo.pdf").
     PDFs must be accessible (tagged, with alt text and headings) before you link them.
     A card with an empty url shows its status and is not clickable. */
  documents: [
    {
      title: "Existing Conditions Memo",
      text: "An overview of current transportation infrastructure, systems, and operations.",
      url: "",
      status: "Coming soon"
    },
    {
      title: "Needs Assessment",
      text: "Identifies what the region needs to manage its transportation system more consistently, from reliable traveler information to clear ownership, staffing, and maintenance. Based on stakeholder interviews and a review of regional plans.",
      url: "https://www.trpa.gov/wp-content/uploads/2026-10-13-Final-Tahoe-TSMO-Plan-Needs-Assessment.pdf",
      status: "Coming soon"
    },
    {
      title: "Regional TSMO Framework",
      text: "Strategies for improving coordination, operations, and data sharing.",
      url: "",
      status: "In development"
    },
    {
      title: "Implementation Plan",
      text: "Priority actions, feasibility assessments, and a roadmap for implementation.",
      url: "",
      status: "In development"
    }
  ],

  /* from and to are YYYY-MM. They set which phase shows as finished or "We are here".
     Keep the ranges from overlapping so only one phase is current. */
  schedule: [
    { when: "Spring to summer 2026", from: "2026-03", to: "2026-06",
      title: "Stakeholder engagement and assessment of existing conditions", text: "" },
    { when: "Summer to fall 2026", from: "2026-07", to: "2026-09",
      title: "Needs assessment",
      text: "Identification of key strengths, gaps, and opportunities for improvement." },
    { when: "Fall 2026 to spring 2027", from: "2026-10", to: "2027-05",
      title: "Development of strategies and implementation plan",
      text: "Priority actions, projects, feasibility assessments, and a roadmap for implementation." },
    { when: "Summer 2027", from: "2027-06", to: "2027-08",
      title: "Final plan completed", text: "" }
  ],

  contact: {
    name: "Rachael Shaw",
    title: "Transportation Planning Analyst",
    agency: "Tahoe Regional Planning Agency",
    email: "rshaw@trpa.gov"
  },

  /* hero loads from the StoryMap. Save a copy in assets/img and change src
     before the StoryMap is deleted, or the photo will disappear.
     Every photo needs alt text that describes what it shows.
     credit shows as "Photo: ..." in the corner of the image. Leave it empty to hide it. */
  images: {
    hero: {
      src: "https://www.arcgis.com/sharing/rest/content/items/06d88fb43d924d4da3e20f28daed8d2d/resources/e8f8ed17-2975-4562-9039-b583f365084e.jpeg?w=2000",
      alt: "Aerial view of traffic on a multilane road beside Lake Tahoe with snow on the ground",
      credit: ""
    },
    why: {
      src: "assets/img/why-meyers-congestion.jpg",
      alt: "A long line of cars backed up at the Pioneer Trail traffic signal, with a roadside work zone ahead",
      credit: "Aurora Novis Rachid, 2026"
    },
    overview: {
      src: "assets/img/overview-corridor-aerial.jpg",
      alt: "Aerial view of a highway running through a lakeside Tahoe town",
      credit: "Generikal, 2024"
    },
    objectives: {
      src: "assets/img/objectives-bus-highway.jpg",
      alt: "A transit bus on a two-lane highway above Lake Tahoe",
      credit: "TTD, Drone Promotions, 2025"
    },
    involved: {
      src: "assets/img/involved-trpa-booth.jpg",
      alt: "People talking with staff at outdoor TRPA, Tahoe Transportation District, and Keep Tahoe Blue booths",
      credit: "TRPA"
    }
  }
};
