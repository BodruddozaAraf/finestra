import Image from "next/image";
import { User } from "@phosphor-icons/react/dist/ssr";
import { TEAM, type TeamMember } from "@/lib/team";

/**
 * The team: the founder in a large frame, then everyone else as equals in a
 * row beneath. On phones each person is a small portrait beside their name
 * with the words under both, so five people don't become five full screens.
 */
export function Team() {
  const [founder, ...others] = TEAM;

  return (
    <section
      aria-labelledby="team-heading"
      className="border-t-[3px] border-[var(--hair)]"
    >
      <div className="px-4 py-14 sm:px-7 sm:py-20">
        <h2
          id="team-heading"
          className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]"
        >
          The team
        </h2>

        <article className="mt-10 grid grid-cols-[7rem_1fr] items-center gap-x-5 gap-y-4 sm:grid-cols-[16rem_1fr] sm:gap-x-10 lg:grid-cols-[20rem_1fr]">
          <Portrait member={founder} sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 112px" />
          <div>
            <h3 className="banner text-[1.3rem] leading-[1.05] tracking-[-0.02em] sm:text-[2.2rem] lg:text-[2.8rem]">
              {founder.name}
            </h3>
            <p className="mt-2 font-semibold leading-snug sm:mt-3 sm:text-[1.15rem]">
              {founder.role}
            </p>
            <p className="mt-5 hidden max-w-[46ch] text-[1.1rem] leading-relaxed sm:block">
              {founder.bio}
            </p>
          </div>
          <p className="col-span-2 leading-relaxed sm:hidden">{founder.bio}</p>
        </article>

        <ul className="mt-12 grid gap-x-7 gap-y-11 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((m) => (
            <li
              key={m.name}
              className="grid grid-cols-[7rem_1fr] content-start items-center gap-x-5 gap-y-4 sm:grid-cols-1"
            >
              <Portrait member={m} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px" />
              <div className="sm:mt-2">
                <h3 className="banner text-[1.1rem] leading-[1.1] sm:text-[1.2rem]">
                  {m.name}
                </h3>
                <p className="mt-2 font-semibold leading-snug">{m.role}</p>
              </div>
              <p className="col-span-full max-w-[46ch] leading-relaxed">
                {m.bio}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A 4:5 frame: the photo, or a silhouette on yellow until there is one. */
function Portrait({ member, sizes }: { member: TeamMember; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border-[3px] border-[var(--color-ink)] bg-[var(--color-plate)]">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        // Cropped at the foot like a portrait. Decoration: the name is beside it.
        <User
          aria-hidden
          weight="fill"
          className="absolute bottom-[-14%] left-1/2 h-auto w-[112%] -translate-x-1/2 text-[var(--color-ink)]"
        />
      )}
    </div>
  );
}
