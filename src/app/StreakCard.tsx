
import { connection } from "next/server";
import type { CSSProperties } from "react";
import { getBuilders, streakFor } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import AuthButton from "./auth-button";

// DATA 1: return the signed-in user's handle, or null when signed out.
// Replace this with your real auth check.
// Return the signed-in user's name, or null when signed out.
async function getSignedInHandle(): Promise<string | null> {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name = user?.user_metadata?.user_name;

  return typeof name === "string" ? name : null;
}

// Awning colors: green, red, blue, yellow
// Same user always gets the same color
const AWNING_COLORS = ["#0F5132", "#D94F4F", "#3B82F6", "#FFC24B"];

function colorFor(handle: string): string {
  let hash = 0;

  for (const char of handle) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return AWNING_COLORS[hash % AWNING_COLORS.length];
}

// Signed-out visitors get a random color on each visit
function randomColor(): string {
  return AWNING_COLORS[
    Math.floor(Math.random() * AWNING_COLORS.length)
  ];
}

export default async function StreakCard() {
  await connection(); // fresh number on every visit

  const handle = await getSignedInHandle();

  // Signed out: show the card with GitHub sign-in.
  if (!handle) {
    return <StreakStall color={randomColor()} />;
  }

  const builders = await getBuilders();
  const me = builders.find((builder) => builder.handle === handle);
  const streak = me ? await streakFor(me) : 0;

  return (
    <StreakStall
      streak={streak}
      color={colorFor(handle)}
    />
  );
}

interface StreakStallProps {
  streak?: number;
  color?: string;
}

const CSS = `
.cs {
  width: 100%;
  max-width: 380px;
  border-radius: 28px;
  overflow: hidden;
  text-align: center;
  background: #08291b;
  box-shadow: 0 28px 56px rgba(0,0,0,.4), inset 0 0 0 1px rgba(255,255,255,.14);
}

.cs-awning {
  display: flex;
  filter: drop-shadow(0 8px 8px rgba(0,0,0,.35));
}

.cs-awning i {
  flex: 1;
  height: 52px;
  border-radius: 0 0 99px 99px;
  background: #f4f8fb;
  transform-origin: top;
  animation: cs-drop .6s cubic-bezier(.2,1.5,.4,1) both;
}

.cs-awning i:nth-child(odd) {
  background: var(--stripe);
}

.cs-body {
  padding: 34px 20px 34px;
}

.cs-board {
  display: flex;
  justify-content: center;
  gap: 10px;
  perspective: 600px;
}

.cs-flap {
  position: relative;
  width: 92px;
  height: 128px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  color: #ffc24b;
  font-size: 96px;
  line-height: 1;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  background: linear-gradient(#17271f 50%, #0f1d16 50%);
  box-shadow: 0 10px 0 #03140c, inset 0 1px 0 rgba(255,255,255,.18);
  transform-origin: center;
  animation: cs-flip .7s cubic-bezier(.3,1.4,.5,1) both;
}

.cs-flap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 3px;
  margin-top: -1px;
  background: #03140c;
}

.cs-flap:empty::before {
  content: "";
  width: 34px;
  height: 8px;
  border-radius: 8px;
  background: #ffc24b;
  opacity: .35;
}

.cs-label {
  display: block;
  margin-top: 30px;
  color: #9fc7b3;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .45em;
  text-transform: uppercase;
}

.cs-heading {
  display: inline-block;
  margin: 20px 0 0;
  padding: 10px 20px;
  border-radius: 99px;
  background: #ffc24b;
  color: #10261c;
  font-family: 'Space Grotesk', inherit;
  font-size: 21px;
  font-weight: 700;
}

@keyframes cs-drop {
  from {
    transform: scaleY(0);
  }
}

@keyframes cs-flip {
  from {
    opacity: 0;
    transform: rotateX(-90deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cs-awning i,
  .cs-flap {
    animation: none;
  }
}
`;

function StreakStall({
  streak,
  color = AWNING_COLORS[0],
}: StreakStallProps) {
  const signedOut = streak === undefined;
  const digits = signedOut
    ? ["", ""]
    : String(streak).padStart(2, "0").split("");

  const heading = "Keep the fire alive.";

  return (
    <div className="cs" style={{ "--stripe": color } as CSSProperties}>
      <style>{CSS}</style>

      <div className="cs-awning" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i
            key={i}
            style={{ animationDelay: `${i * 0.06}s` }}
          />
        ))}
      </div>

      <div className="cs-body">
        <div
          role="img"
          aria-label={
            signedOut
              ? "Sign in to see your streak"
              : `${streak} day streak`
          }
        >
          <div className="cs-board">
            {digits.map((digit, i) => (
              <span
                key={`${i}-${digit}`}
                className="cs-flap"
                style={{
                  animationDelay: `${0.4 + i * 0.18}s`,
                }}
              >
                {digit}
              </span>
            ))}
          </div>

          <span className="cs-label">
            {signedOut ? "Your streak" : "Day streak"}
          </span>
        </div>

        {signedOut ? (
          <div className="mt-5 flex justify-center">
            <AuthButton />
          </div>
        ) : (
          <h2 className="cs-heading">{heading}</h2>
        )}
      </div>
    </div>
  );
}
