export const SITE = {
  url: "https://marcusfelix.pages.dev",
  name: "Marcus Felix",
  fullName: "Marcus Vinicius Felix Oliveira",
  firstName: "Marcus Vinicius",
  lastName: "Felix Oliveira",
  jobTitle: "Product Engineer",
  title: "Marcus Felix (Marcus Vinicius Felix Oliveira) — Product Engineer",
  keywords: ["Marcus Felix", "Marcus Vinicius Felix Oliveira", "Marcus Vinicius Felix", "Product Engineer", "Just Dice"],
  description:
    "Marcus Vinicius Felix Oliveira (Marcus Felix) is a Product Engineer at Just Dice GmbH, building digital products from design to implementation. Articles, projects and notes.",
  image: "/assets/marcus.jpeg",
  sameAs: [
    "https://github.com/marcusfelix",
    "https://www.linkedin.com/in/marcusvfelix/",
  ],
  worksFor: {
    name: "Just Dice GmbH",
    url: "https://justdice.io",
  },
} as const;

export const personSchema = {
  "@type": "Person",
  "@id": `${SITE.url}/#person`,
  name: SITE.fullName,
  alternateName: SITE.name,
  givenName: SITE.firstName,
  familyName: SITE.lastName,
  url: SITE.url,
  image: new URL(SITE.image, SITE.url).href,
  jobTitle: SITE.jobTitle,
  description: SITE.description,
  worksFor: {
    "@type": "Organization",
    name: SITE.worksFor.name,
    url: SITE.worksFor.url,
  },
  sameAs: [...SITE.sameAs],
};
