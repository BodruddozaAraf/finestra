/**
 * The people behind Finestra, for the About page. Names, roles and wording
 * were supplied by the client in December 2026; keep them as written.
 *
 * ---- Adding a real photo ----
 * 1. Put the file in public/team/, for example public/team/aqib.jpg. A
 *    portrait crop (4:5) with the face in the upper half fits the frame best.
 * 2. Add `photo: "/team/aqib.jpg"` to that person below.
 * Until then the frame shows a painted silhouette.
 */
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  /** Path under public/. Without one, a placeholder silhouette is drawn. */
  photo?: string;
};

/** In the client's order. The founder leads: the first entry gets the large frame. */
export const TEAM: TeamMember[] = [
  {
    name: "Md. Aqib Ahnaf",
    role: "Founder & CEO",
    bio: "Aqib founded Finestra on 31 October 2018. He leads its overall direction, business development and day-to-day management.",
  },
  {
    name: "Mohammad Sayeem Khan",
    role: "Business Associate",
    bio: "Sayeem is a valued part of Finestra's journey, working alongside the team to support the company's progress and help turn new ideas into opportunities for growth.",
  },
  {
    name: "Mohammed Shimul Kabir",
    role: "Operations & Moderation",
    bio: "Shimul works closely with the founder to oversee daily operations, customer engagement and business activities.",
  },
  {
    name: "Bodruddoza Araf",
    role: "Web Developer & SEO Specialist",
    bio: "Bodruddoza built Finestra's website and now works on its search engine optimisation, helping more people discover the brand online.",
  },
  {
    name: "Fardeen Khan",
    role: "Business Associate",
    bio: "Fardeen is part of the team driving Finestra forward, contributing to its business growth and the development of new opportunities.",
  },
];
