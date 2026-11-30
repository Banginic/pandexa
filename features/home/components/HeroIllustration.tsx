"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Cartoon voting scene: two voters, a ballot box, a ballot dropping into the
 * slot, and a phone showing a confirmed vote. Pure inline SVG, so no image
 * files, no licensing issues and it follows your theme tokens
 * (primary / accent / foreground / background).
 */
export function HeroIllustration({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 520 440"
      role="img"
      aria-label="Illustration of two people voting online and a ballot dropping into a ballot box"
      className={className}
    >
      {/* soft background blobs */}
      <circle cx="260" cy="215" r="190" className="fill-accent/10" />
      <circle cx="90" cy="90" r="38" className="fill-primary/10" />
      <circle cx="450" cy="110" r="26" className="fill-accent/20" />

      {/* floating confetti */}
      {[
        { x: 120, y: 60, d: 0 },
        { x: 410, y: 60, d: 0.6 },
        { x: 300, y: 40, d: 1.2 },
        { x: 40, y: 220, d: 0.9 },
      ].map((s, i) => (
        <motion.g
          key={i}
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: s.d,
          }}
        >
          <path
            d={`M${s.x} ${s.y - 9} l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3 l6 -3 z`}
            className="fill-accent"
          />
        </motion.g>
      ))}

      {/* ground shadow */}
      <ellipse cx="260" cy="400" rx="215" ry="16" className="fill-foreground/10" />

      {/* ballot paper dropping into the slot (drawn before the box so the lid covers it) */}
      <motion.g
        initial={{ y: reduce ? 0 : -50, opacity: reduce ? 1 : 0 }}
        animate={
          reduce
            ? undefined
            : { y: [-50, 46, 46], opacity: [0, 1, 0] }
        }
        transition={{
          duration: 2.6,
          repeat: Infinity,
          repeatDelay: 0.8,
          ease: "easeInOut",
          times: [0, 0.7, 1],
        }}
      >
        <rect
          x="228"
          y="140"
          width="84"
          height="108"
          rx="8"
          className="fill-background stroke-foreground"
          strokeWidth="4"
        />
        <rect x="242" y="156" width="40" height="6" rx="3" className="fill-foreground/30" />
        <rect x="242" y="172" width="56" height="6" rx="3" className="fill-foreground/20" />
        <rect
          x="242"
          y="194"
          width="22"
          height="22"
          rx="5"
          className="fill-accent stroke-foreground"
          strokeWidth="3"
        />
        <path
          d="M247 205 l6 6 l10 -12"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="272" y="200" width="26" height="6" rx="3" className="fill-foreground/20" />
      </motion.g>

      {/* ballot box */}
      <rect
        x="170"
        y="250"
        width="200"
        height="145"
        rx="16"
        className="fill-primary stroke-foreground"
        strokeWidth="4"
      />
      <rect
        x="152"
        y="228"
        width="236"
        height="32"
        rx="12"
        className="fill-foreground"
      />
      <rect x="222" y="238" width="96" height="11" rx="5.5" className="fill-background" />
      <rect
        x="205"
        y="285"
        width="130"
        height="76"
        rx="12"
        className="fill-background stroke-foreground"
        strokeWidth="3"
      />
      <path
        d="M232 325 L254 346 L305 300"
        fill="none"
        className="stroke-accent"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* voter on the left, "I voted" sticker */}
      <g>
        {/* legs */}
        <rect x="68" y="340" width="20" height="58" rx="10" className="fill-foreground" />
        <rect x="102" y="340" width="20" height="58" rx="10" className="fill-foreground" />
        {/* body */}
        <rect
          x="52"
          y="226"
          width="86"
          height="125"
          rx="38"
          className="fill-accent stroke-foreground"
          strokeWidth="4"
        />
        {/* raised arm holding the ballot toward the box */}
        <path
          d="M132 258 C 160 250, 176 226, 192 196"
          fill="none"
          stroke="#C68642"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="193" cy="193" r="11" fill="#C68642" />
        {/* sticker */}
        <circle cx="95" cy="288" r="17" className="fill-background stroke-foreground" strokeWidth="3" />
        <path
          d="M86 288 l7 7 l13 -15"
          fill="none"
          className="stroke-primary"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* head */}
        <circle cx="95" cy="182" r="38" fill="#C68642" className="stroke-foreground" strokeWidth="4" />
        <path
          d="M57 176 C 56 140, 134 140, 133 176 C 120 160, 72 160, 57 176 Z"
          className="fill-foreground"
        />
        <circle cx="81" cy="186" r="4.5" className="fill-foreground" />
        <circle cx="109" cy="186" r="4.5" className="fill-foreground" />
        <path
          d="M82 201 Q95 214 108 201"
          fill="none"
          className="stroke-foreground"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* voter on the right, voting from a phone */}
      <g>
        <rect x="428" y="342" width="18" height="56" rx="9" className="fill-foreground" />
        <rect x="458" y="342" width="18" height="56" rx="9" className="fill-foreground" />
        <rect
          x="412"
          y="232"
          width="82"
          height="120"
          rx="36"
          className="fill-primary stroke-foreground"
          strokeWidth="4"
        />
        {/* head with hair bun */}
        <circle cx="453" cy="150" r="14" className="fill-foreground" />
        <circle cx="453" cy="190" r="36" fill="#8D5524" className="stroke-foreground" strokeWidth="4" />
        <path
          d="M418 184 C 418 150, 488 150, 488 184 C 476 168, 430 168, 418 184 Z"
          className="fill-foreground"
        />
        <circle cx="441" cy="194" r="4.5" className="fill-foreground" />
        <circle cx="465" cy="194" r="4.5" className="fill-foreground" />
        <path
          d="M442 207 Q453 218 464 207"
          fill="none"
          className="stroke-foreground"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* arm + phone */}
        <path
          d="M420 270 C 400 280, 392 288, 392 300"
          fill="none"
          stroke="#8D5524"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <rect
          x="374"
          y="268"
          width="40"
          height="68"
          rx="8"
          className="fill-foreground"
        />
        <rect x="379" y="275" width="30" height="54" rx="4" className="fill-background" />
        <motion.g
          animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "394px 302px" }}
        >
          <circle cx="394" cy="302" r="11" className="fill-accent" />
          <path
            d="M388 302 l5 5 l9 -11"
            fill="none"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
        <rect x="383" y="320" width="22" height="4" rx="2" className="fill-foreground/30" />
      </g>
    </svg>
  );
}