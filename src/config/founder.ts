import { siteConfig } from "./site";

/**
 * Edit this file to update the founder profile.
 * To add a photograph, place it in /public/images/founder/ and set `photo`
 * (for example "/images/founder/aritra-de.jpg").
 */
export const founder = {
  name: "Aritra De",
  initials: "AD",
  designation: "Founder, RevEx Consultancy",
  organisation: "RevEx Consultancy",
  photo: "/images/founder/aritra-de.jpg" as string,
  photoAlt: "Portrait of Aritra De, Founder of RevEx Consultancy",
  linkedinUrl: siteConfig.linkedinUrl,
  bio: [
    "Aritra founded RevEx Consultancy so business owners could hand off marketing and growth to one accountable partner instead of juggling freelancers and agencies.",
    "He works directly with every client: running the free consultation, building the growth plan, and managing the specialists and development partners who deliver it, from websites and SEO to content, automation and outbound sales.",
  ],
};
