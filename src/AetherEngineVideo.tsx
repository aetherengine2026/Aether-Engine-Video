import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: HEADING_FONT } = loadMontserrat("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: BODY_FONT } = loadInter("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const COLORS = {
  bg: "#0B0C10",
  card: "rgba(22, 24, 31, 0.88)",
  border: "rgba(212, 175, 55, 0.28)",
  borderSoft: "rgba(255, 255, 255, 0.08)",
  gold: "#D4AF37",
  goldBright: "#F3DA82",
  goldDeep: "#9D7B1D",
  text: "#F5F5F7",
  muted: "#A1A7B5",
  danger: "#EF6B6B",
  dangerSoft: "rgba(239, 107, 107, 0.14)",
  dangerBorder: "rgba(239, 107, 107, 0.45)",
  amber: "#F0A84B",
  safe: "#4ADE80",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const goldTextStyle: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg, ${COLORS.goldBright} 0%, ${COLORS.gold} 52%, ${COLORS.goldDeep} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: COLORS.gold,
};

const BackgroundLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const driftX = Math.sin(frame / 90) * 40;
  const driftY = Math.cos(frame / 110) * 35;
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.045) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          top: 260 + driftY,
          left: 150 + driftX,
          background:
            "radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.03) 48%, rgba(11,12,16,0) 75%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          borderRadius: "50%",
          bottom: 180 - driftY,
          right: -120 - driftX * 0.5,
          background:
            "radial-gradient(circle, rgba(212,175,55,0.09) 0%, rgba(11,12,16,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, rgba(11,12,16,0) 35%, rgba(6,7,10,0.75) 100%)",
        }}
      />
      {/* Top progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(255,255,255,0.07)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${COLORS.goldDeep}, ${COLORS.gold}, ${COLORS.goldBright})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const SafeBox: React.FC<{
  children: React.ReactNode;
  opacity?: number;
}> = ({ children, opacity = 1 }) => (
  <AbsoluteFill
    style={{
      paddingTop: 190,
      paddingBottom: 310,
      paddingLeft: 84,
      paddingRight: 150,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      opacity,
    }}
  >
    {children}
  </AbsoluteFill>
);

const Eyebrow: React.FC<{ label: string; color?: string }> = ({
  label,
  color = COLORS.gold,
}) => (
  <div
    style={{
      fontFamily: BODY_FONT,
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: 3.5,
      textTransform: "uppercase",
      color,
      border: `1.5px solid ${color}55`,
      backgroundColor: `${color}14`,
      padding: "12px 26px",
      borderRadius: 999,
      marginBottom: 42,
    }}
  >
    {label}
  </div>
);

/* ===== SCENE 1: HOOK (0.00s - 8.77s | 263 frames) ===== */
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 120 } });
  const strike = interpolate(frame, [100, 128], [0, 100], clamp);
  const swapOut = interpolate(frame, [150, 162], [1, 0], clamp);
  const swapIn = spring({
    frame: Math.max(0, frame - 161),
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const slam = spring({
    frame: Math.max(0, frame - 196),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const fadeOut = interpolate(frame, [249, 263], [1, 0], clamp);

  return (
    <SafeBox opacity={fadeOut}>
      {frame < 162 ? (
        <div
          style={{
            textAlign: "center",
            opacity: swapOut * enter,
            transform: `translateY(${(1 - enter) * 40}px) scale(${0.94 + 0.06 * enter})`,
          }}
        >
          <div style={{ display: "inline-block" }}>
            <Eyebrow label="REALITA TRADER GOLD" />
          </div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 52,
              fontWeight: 600,
              color: COLORS.muted,
              marginBottom: 24,
              lineHeight: 1.25,
            }}
          >
            Kebanyakan kalah
            <br />
            bukan karena gagal
          </div>
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: HEADING_FONT,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: 2,
              color: COLORS.text,
            }}
          >
            ANALISA.
            <div
              style={{
                position: "absolute",
                left: -14,
                top: "52%",
                height: 11,
                width: `${strike * 1.06}%`,
                borderRadius: 99,
                backgroundColor: COLORS.gold,
                transform: "rotate(-4deg)",
                boxShadow: "0 0 24px rgba(212,175,55,0.65)",
              }}
            />
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", width: "100%" }}>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 54,
              fontWeight: 600,
              color: COLORS.muted,
              marginBottom: 24,
              opacity: swapIn,
              transform: `translateY(${(1 - swapIn) * 30}px)`,
            }}
          >
            Tapi karena...
          </div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 100,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: 1.5,
              opacity: slam,
              transform: `scale(${1.18 - 0.18 * slam})`,
              ...goldTextStyle,
            }}
          >
            TANGAN
            <br />
            SENDIRI.
          </div>
          <div
            style={{
              width: interpolate(frame, [202, 232], [0, 320], clamp),
              height: 5,
              background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
              margin: "36px auto 0",
              borderRadius: 99,
            }}
          />
        </div>
      )}
    </SafeBox>
  );
};

/* ===== SCENE 2: GESER STOP LOSS (8.77s - 20.93s | 365 frames) ===== */
const Scene2ShiftSL: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const fadeOut = interpolate(frame, [351, 365], [1, 0], clamp);

  const lineProgress = interpolate(frame, [15, 295], [14, 100], clamp);
  const drag1 = interpolate(frame, [222, 255], [0, 96], clamp);
  const drag2 = interpolate(frame, [265, 295], [0, 88], clamp);
  const slY = 290 + drag1 + drag2;

  const isDragging = frame >= 220;
  const riskLabel =
    frame < 228 ? "-1.0R" : frame < 270 ? "-2.3R" : "-3.8R";

  const warningIn = spring({
    frame: Math.max(0, frame - 178),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const quoteIn = spring({
    frame: Math.max(0, frame - 306),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const entryY = 140;

  return (
    <SafeBox opacity={fadeOut}>
      <Eyebrow
        label={isDragging ? "STOP LOSS DIGESER" : "RENCANA AWAL: RAPI"}
        color={isDragging ? COLORS.danger : COLORS.gold}
      />

      {/* Chart card */}
      <div
        style={{
          width: "100%",
          borderRadius: 34,
          backgroundColor: COLORS.card,
          border: `2px solid ${isDragging ? COLORS.dangerBorder : COLORS.border}`,
          padding: "30px 26px 26px",
          boxShadow: isDragging
            ? "0 20px 60px rgba(239,107,107,0.16)"
            : "0 20px 60px rgba(0,0,0,0.45)",
          transform: `translateY(${(1 - cardIn) * 45}px)`,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
            paddingLeft: 8,
            paddingRight: 8,
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.text,
              letterSpacing: 1.5,
            }}
          >
            GOLD / XAUUSD
          </span>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 26,
              fontWeight: 700,
              color: isDragging ? COLORS.danger : COLORS.gold,
              backgroundColor: isDragging
                ? COLORS.dangerSoft
                : "rgba(212,175,55,0.14)",
              padding: "6px 18px",
              borderRadius: 999,
            }}
          >
            RISIKO {riskLabel}
          </span>
        </div>

        <svg width="100%" viewBox="0 0 760 540" style={{ display: "block" }}>
          {/* Grid lines */}
          {[140, 290, 440].map((gy) => (
            <line
              key={gy}
              x1={0}
              y1={gy}
              x2={760}
              y2={gy}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1.5}
            />
          ))}

          {/* Entry line */}
          <line
            x1={10}
            y1={entryY}
            x2={750}
            y2={entryY}
            stroke={COLORS.gold}
            strokeWidth={2.5}
            strokeDasharray="10 8"
            opacity={0.75}
          />
          <text
            x={20}
            y={entryY - 12}
            fill={COLORS.gold}
            fontFamily={BODY_FONT}
            fontSize={22}
            fontWeight={700}
          >
            ENTRY
          </text>

          {/* Draggable danger zone fill */}
          <rect
            x={0}
            y={290}
            width={760}
            height={Math.max(0, slY - 290)}
            fill="rgba(239,107,107,0.14)"
          />

          {/* Original SL ghost */}
          {isDragging && (
            <line
              x1={10}
              y1={290}
              x2={750}
              y2={290}
              stroke="rgba(239,107,107,0.35)"
              strokeWidth={2}
              strokeDasharray="6 6"
            />
          )}

          {/* Price line */}
          <path
            d="M 20 140 L 110 118 L 195 158 L 280 185 L 365 256 L 430 278 L 510 340 L 580 370 L 660 436 L 725 456"
            fill="none"
            stroke={COLORS.goldBright}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - lineProgress}
          />

          {/* Current Stop Loss draggable line */}
          <line
            x1={10}
            y1={slY}
            x2={750}
            y2={slY}
            stroke={COLORS.danger}
            strokeWidth={4.5}
            strokeDasharray="14 8"
          />
          <rect
            x={565}
            y={slY - 24}
            width={180}
            height={46}
            rx={23}
            fill={COLORS.danger}
          />
          <text
            x={655}
            y={slY + 8}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BODY_FONT}
            fontSize={22}
            fontWeight={800}
          >
            SL {riskLabel}
          </text>
        </svg>
      </div>

      {/* Sub captions */}
      <div style={{ marginTop: 40, minHeight: 150, textAlign: "center" }}>
        {frame >= 178 && frame < 306 && (
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 50,
              fontWeight: 700,
              color: COLORS.amber,
              opacity: warningIn,
              transform: `translateY(${(1 - warningIn) * 20}px)`,
            }}
          >
            Jari mulai gatel...
          </div>
        )}
        {frame >= 306 && (
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 52,
              fontWeight: 700,
              fontStyle: "italic",
              color: COLORS.text,
              opacity: quoteIn,
              transform: `scale(${0.92 + 0.08 * quoteIn})`,
            }}
          >
            &ldquo;Bentar lagi juga balik...&rdquo;
          </div>
        )}
      </div>
    </SafeBox>
  );
};

/* ===== SCENE 3: OVERTRADE / EMOSI (20.93s - 29.93s | 270 frames) ===== */
const Scene3Overtrade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meter = interpolate(frame, [42, 82], [18, 96], clamp);
  const fadeOut = interpolate(frame, [248, 270], [1, 0], clamp);

  const orders = [
    { start: 85, side: "BUY", desc: "Tanpa rencana" },
    { start: 108, side: "SELL", desc: "Lot ditambah" },
    { start: 130, side: "BUY", desc: "Tanpa stop loss" },
    { start: 152, side: "OPEN", desc: "Balas dendam" },
  ];

  const captionIn = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 14, stiffness: 135 },
  });

  return (
    <SafeBox opacity={fadeOut}>
      <Eyebrow label="JEBAKAN EMOSI" color={COLORS.danger} />

      {/* Loss + Emotion gauge card */}
      <div
        style={{
          width: "100%",
          borderRadius: 30,
          backgroundColor: COLORS.card,
          border: `1.5px solid ${COLORS.dangerBorder}`,
          padding: "28px 34px",
          marginBottom: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.text,
            }}
          >
            Level Emosi
          </span>
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 36,
              fontWeight: 800,
              color: COLORS.danger,
            }}
          >
            {Math.round(meter)}%
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 24,
            borderRadius: 99,
            backgroundColor: "rgba(255,255,255,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${meter}%`,
              borderRadius: 99,
              background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.amber}, ${COLORS.danger})`,
            }}
          />
        </div>
      </div>

      {/* Rapid impulsive orders */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
        {orders.map((ord, idx) => {
          if (frame < ord.start) return null;
          const p = spring({
            frame: frame - ord.start,
            fps,
            config: { damping: 14, stiffness: 190 },
          });
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "22px 30px",
                borderRadius: 24,
                backgroundColor: COLORS.dangerSoft,
                border: `1.5px solid ${COLORS.dangerBorder}`,
                opacity: p,
                transform: `translateX(${(1 - p) * (idx % 2 === 0 ? -50 : 50)}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 34,
                  fontWeight: 800,
                  color: COLORS.danger,
                }}
              >
                {ord.side} GOLD
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {ord.desc}
              </span>
            </div>
          );
        })}
      </div>

      {frame >= 155 && (
        <div
          style={{
            marginTop: 42,
            textAlign: "center",
            fontFamily: HEADING_FONT,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.25,
            color: COLORS.text,
            opacity: captionIn,
            transform: `translateY(${(1 - captionIn) * 24}px)`,
          }}
        >
          Pengen buru-buru
          <br />
          <span style={goldTextStyle}>balikin modal hari ini juga.</span>
        </div>
      )}
    </SafeBox>
  );
};

/* ===== SCENE 4: DISIPLIN & PERAN ROBOT (29.93s - 43.93s | 420 frames) ===== */
const Scene4Discipline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const part1Out = interpolate(frame, [164, 177], [1, 0], clamp);
  const strikeGraphic = interpolate(frame, [78, 102], [0, 100], clamp);
  const disciplineIn = spring({
    frame: Math.max(0, frame - 123),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const pill1 = spring({
    frame: Math.max(0, frame - 177),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const pill2 = spring({
    frame: Math.max(0, frame - 287),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const noEmo = spring({
    frame: Math.max(0, frame - 348),
    fps,
    config: { damping: 13, stiffness: 170 },
  });
  const fadeOut = interpolate(frame, [406, 420], [1, 0], clamp);

  return (
    <SafeBox opacity={fadeOut}>
      {frame < 177 ? (
        <div
          style={{
            width: "100%",
            textAlign: "center",
            opacity: part1Out,
          }}
        >
          <div style={{ display: "inline-block" }}>
            <Eyebrow label="MARKET GOLD • GERAK CEPAT" />
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 36,
              fontWeight: 600,
              color: COLORS.muted,
              marginBottom: 22,
            }}
          >
            Musuh terberat bukan
          </div>
          <div
            style={{
              position: "relative",
         
