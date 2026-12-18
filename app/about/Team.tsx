import Image from "next/image";
import { User } from "@phosphor-icons/react/dist/ssr";
import { TEAM, TEAM_ROWS, memberId, type TeamMember } from "@/lib/team";
import { TeamRoster } from "./TeamRoster";

/**
 * The team as a tree, narrow at the top: the founder alone, then two, then two
 * spread wider, each row centred. An ink trunk runs down the middle, between
 * the pairs, and branches across to each person on the row below.
 *
 * On desktop the tree takes the right of the section and TeamRoster the
 * left, pinned beside it as the tree scrolls.
 *
 * Each row sets its own card width (--w) and gap (--g); the branch across a
 * row is drawn from those, centre to centre.
 */
const ROW_SIZES = [
  // The founder.
  "[--w:11rem] sm:[--w:17rem] lg:[--w:19rem] [--g:0rem]",
  // Then the rows of two, each spread a little wider than the one above.
  "[--w:9.5rem] sm:[--w:14rem] lg:[--w:15rem] [--g:1rem] sm:[--g:3rem] lg:[--g:5rem]",
  "[--w:9.5rem] sm:[--w:14rem] lg:[--w:15rem] [--g:1.5rem] sm:[--g:7rem] lg:[--g:7rem] xl:[--g:13rem]",
];

export function Team() {
  let from = 0;
  const rows = TEAM_ROWS.map((n) => TEAM.slice(from, (from += n)));

  return (
    <section
      aria-labelledby="team-heading"
      className="border-t-[3px] border-[var(--hair)]"
    >
      <div className="px-4 py-14 sm:px-7 sm:py-20 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-14">
        <TeamRoster
          entries={rows.flatMap((row, r) =>
            row.map((m) => ({ id: memberId(m), name: m.name, role: m.role, row: r })),
          )}
        />

        <div className="mt-10 sm:mt-14 lg:mt-2">
          {rows.map((row, r) => {
            const top = r === 0;
            const more = r < rows.length - 1;
            return (
              <ul
                key={r}
                className={`relative flex items-stretch justify-center gap-x-[var(--g)] ${top ? "" : "pt-12"} ${ROW_SIZES[Math.min(r, ROW_SIZES.length - 1)]}`}
              >
                {!top && (
                  <>
                    {/* The trunk down from the row above, and the branch
                        across this one, centre to centre. */}
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-0 h-6 w-[3px] -translate-x-1/2 bg-[var(--color-ink)]"
                    />
                    {row.length > 1 && (
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-6 h-[3px] w-[calc(var(--w)+var(--g)+3px)] -translate-x-1/2 bg-[var(--color-ink)]"
                      />
                    )}
                  </>
                )}
                {more && !top && (
                  // The trunk carries on down between the pair to the next row.
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-1/2 top-6 w-[3px] -translate-x-1/2 bg-[var(--color-ink)]"
                  />
                )}
                {row.map((m) => (
                  <li
                    key={m.name}
                    id={memberId(m)}
                    className={`relative w-[var(--w)] text-center ${top ? "" : "before:absolute before:-top-6 before:left-1/2 before:h-6 before:w-[3px] before:-translate-x-1/2 before:bg-[var(--color-ink)]"}`}
                  >
                    <Member member={m} lead={top} />
                  </li>
                ))}
              </ul>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Member({ member, lead }: { member: TeamMember; lead: boolean }) {
  return (
    // White behind the words so the trunk passes behind them, not through.
    <div className="bg-[var(--ground)] pb-2">
      <Portrait
        member={member}
        sizes={lead ? "(min-width: 1024px) 304px, (min-width: 640px) 272px, 176px" : "(min-width: 1024px) 240px, (min-width: 640px) 224px, 152px"}
      />
      <h3
        className={`banner mt-4 leading-[1.08] tracking-[-0.015em] ${lead ? "text-[1.3rem] sm:text-[1.9rem]" : "text-[1rem] sm:text-[1.2rem]"}`}
      >
        {member.name}
      </h3>
      <p className="mt-1.5 text-[0.9rem] font-semibold leading-snug sm:text-[1rem]">
        {member.role}
      </p>
      <p
        className={`mx-auto mt-3 leading-relaxed ${lead ? "max-w-[34ch] text-[0.95rem] sm:text-[1.02rem]" : "text-[0.85rem] sm:text-[0.95rem]"}`}
      >
        {member.bio}
      </p>
    </div>
  );
}

/** A 4:5 frame: the photo, or a silhouette on yellow until there is one. */
function Portrait({ member, sizes }: { member: TeamMember; sizes: string }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-[78%] overflow-hidden sm:w-[70%] border-[3px] border-[var(--color-ink)] bg-[var(--color-plate)]">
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

