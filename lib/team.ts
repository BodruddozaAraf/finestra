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

/**
 * The tree, top down: the founder alone, then Sayeem and Fardeen, then Araf
 * and Shimul (TEAM_ROWS). The client set this order in December 2026.
 */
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
    name: "Fardeen Khan",
    role: "Business Associate",
    bio: "Fardeen is part of the team driving Finestra forward, contributing to its business growth and the development of new opportunities.",
  },
  {
    name: "Bodruddoza Araf",
    role: "Web Developer & SEO Specialist",
    bio: "Bodruddoza built Finestra's website and now works on its search engine optimisation, helping more people discover the brand online.",
  },
  {
    name: "Mohammed Shimul Kabir",
    role: "Operations & Moderation",
    bio: "Shimul works closely with the founder to oversee daily operations, customer engagement and business activities.",
  },
];

/** How many people stand on each row of the tree, top down. */
export const TEAM_ROWS = [1, 2, 2];

/** The id each person's place in the tree carries, for the roster to jump to. */
export const memberId = (m: Pick<TeamMember, "name">) =>
  `team-${m.name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`;
