import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BF, Bg, Box, C, CL, GT, HF, S1, S2, Subs, Tag, TopHud, ab, ei, fx, shake, sp, ts } from "./scenesA";

// === SCENE 3: GAUGE EMOSI + EQUITY CURVE TERJUN + ORDER SPAM ===
const ORDS = [
  [85, "BUY", "Tanpa rencana"],
  [108, "SELL", "Lot ditambah"],
  [130, "BUY", "Tanpa stop loss"],
  [152, "OPEN", "Balas dendam"],
] as const;

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = ei(f, 28, 70, 18, 96);
  const jitter = f >= 70 ? Math.sin(f * 1.9) * 2.2 : 0;
  const pct = Math.min(99, m + jitter);
  const angle = -90 + (pct / 100) * 180;
  const cap = sp(f, fps, 155, 16, 300);
  const eqPct = ei(f, 75, 178, 0, 100);
  const shX = shake(f, 85, 100, 7) + shake(f, 108, 122, 8) + shake(f, 130, 144, 10) + shake(f, 152, 170, 12);

  return (
    <Box o={interpolate(f, [248, 270], [1, 0], CL)}>
      <div style={{ width: "100%", textAlign: "center", transform: `translateX(${shX}px)` }}>
        <Tag t="JEBAKAN EMOSI" c={C.r} mb={20} />

        {/* Gauge / Speedometer Emosi */}
        <div
          style={{
            width: "100%",
            borderRadius: 30,
            backgroundColor: C.cd,
            border: `2px solid ${C.rb}`,
            padding: "20px 26px 18px",
            marginBottom: 18,
            ...fx("row", 20, { justifyContent: "space-between" }),
          }}
        >
          <svg width="290" height="168" viewBox="0 0 420 220" style={{ flexShrink: 0 }}>
            <defs>
              <linearGradient id="emoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={C.g} />
                <stop offset="50%" stopColor={C.a} />
                <stop offset="100%" stopColor={C.r} />
              </linearGradient>
            </defs>
            <path d="M 70 185 A 140 140 0 0 1 350 185" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth={30} strokeLinecap="round" />
            <path
              d="M 70 185 A 140 140 0 0 1 350 185"
              fill="none"
              stroke="url(#emoGrad)"
              strokeWidth={30}
              strokeLinecap="round"
              strokeDasharray={440}
              strokeDashoffset={440 * (1 - pct / 100)}
            />
            <g transform={`translate(210, 185) rotate(${angle})`}>
              <polygon points="-8,0 0,-118 8,0" fill="#FFF" />
              <circle cx={0} cy={0} r={16} fill={C.r} stroke="#FFF" strokeWidth={4} />
            </g>
          </svg>

          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={ts(BF, 22, 700, C.mu, { letterSpacing: 1 })}>LEVEL EMOSI</div>
            <div style={ts(HF, 72, 800, pct > 65 ? C.r : C.a, { lineHeight: 1.05 })}>{Math.round(pct)}%</div>
            <div
              style={{
                display: "inline-block",
                marginTop: 8,
                padding: "6px 14px",
                borderRadius: 99,
                backgroundColor: pct > 65 ? C.rs : "rgba(240,168,75,.16)",
                ...ts(BF, 18, 800, pct > 65 ? C.r : C.a, { letterSpacing: 1.2 }),
              }}
            >
              {pct > 75 ? "OVERTRADE!" : pct > 45 ? "MEMANAS" : "WASPADA"}
            </div>
          </div>
        </div>

        {/* Grafik Equity Curve Menurun */}
        <div
          style={{
            width: "100%",
            borderRadius: 28,
            backgroundColor: C.cd2,
            border: `1.5px solid ${C.rb}`,
            padding: "18px 24px 14px",
            marginBottom: 18,
          }}
        >
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 8 })}>
            <span style={ts(BF, 21, 700, C.tx)}>Kurva Saldo (Revenge Trade)</span>
            <span style={ts(HF, 22, 800, C.r)}>{f >= 85 ? "DRAWDOWN ↘" : "TURUN AWAL"}</span>
          </div>
          <svg width="100%" viewBox="0 0 700 175" style={{ display: "block" }}>
            {[35, 88, 145].map((y) => (
              <line key={y} x1={12} y1={y} x2={688} y2={y} stroke="rgba(255,255,255,.07)" strokeWidth={1.5} />
            ))}
            <path
              d="M16 36 L140 36 L185 68 L280 62 L330 104 L430 98 L495 138 L585 132 L680 164"
              fill="none"
              stroke={C.r}
              strokeWidth={5.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 - (18 + eqPct * 0.82)}
            />
            {ORDS.map(([st], i) => {
              if (f < st) return null;
              const pts = [
                [185, 68],
                [330, 104],
                [495, 138],
                [680, 164],
              ];
              const [cx, cy] = pts[i];
              return <circle key={i} cx={cx} cy={cy} r={9} fill={C.r} stroke="#FFF" strokeWidth={2.5} />;
            })}
          </svg>
        </div>

        {/* Log Order Balas Dendam */}
        <div style={fx("column", 12, { width: "100%", alignItems: "stretch", minHeight: 300 })}>
          {ORDS.map(([st, sd, ds], i) => {
            if (f < st) return null;
            const p = sp(f, fps, st, 15, 340);
            return (
              <div
                key={i}
                style={fx("row", 0, {
                  justifyContent: "space-between",
                  padding: "16px 26px",
                  borderRadius: 20,
                  backgroundColor: C.rs,
                  border: `1.5px solid ${C.rb}`,
                  opacity: p,
                  transform: `translateX(${(1 - p) * (i % 2 ? 44 : -44)}px)`,
                })}
              >
                <div style={fx("row", 12)}>
                  <span style={{ ...ts(HF, 28, 800, C.r) }}>{sd} GOLD</span>
                  <span style={{ ...ts(BF, 17, 700, "#FFF"), backgroundColor: C.r, padding: "2px 10px", borderRadius: 99 }}>#{i + 1}</span>
                </div>
                <span style={ts(BF, 26, 600, C.tx)}>{ds}</span>
              </div>
            );
          })}
        </div>

        {f >= 155 && (
          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              ...ts(HF, 40, 700, C.tx, { lineHeight: 1.22 }),
              opacity: cap,
              transform: `translateY(${(1 - cap) * 18}px)`,
            }}
          >
            Pengen buru-buru
            <br />
            <span style={GT}>balikin modal hari ini juga.</span>
          </div>
        )}
      </div>
    </Box>
  );
};

// === SCENE 4: VOLATILITAS + PERBANDINGAN 2 KURVA + ALUR ===
const VOL_BARS = [42, 118, 66, 134, 52, 148, 84, 126, 60, 152, 92, 138, 70, 142, 58, 122];

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const st = ei(f, 70, 82, 0, 100);
  const dc = sp(f, fps, 120, 16, 300);
  const p1 = sp(f, fps, 177, 16, 290);
  const p2 = sp(f, fps, 282, 16, 290);
  const ne = sp(f, fps, 344, 14, 340);

  const rowS = (bg: string, bdr: string, p: number): React.CSSProperties =>
    fx("row", 20, {
      width: "100%",
      padding: "22px 26px",
      borderRadius: 24,
      backgroundColor: bg,
      border: bdr,
      marginBottom: 14,
      opacity: p,
      transform: `translateY(${(1 - p) * 24}px)`,
    });
  const icS = (bg: string, c: string): React.CSSProperties =>
    fx("row", 0, {
      width: 52,
      height: 52,
      borderRadius: "50%",
      backgroundColor: bg,
      color: c,
      fontSize: 30,
      fontWeight: 800,
      justifyContent: "center",
      flexShrink: 0,
    });

  return (
    <Box o={interpolate(f, [406, 420], [1, 0], CL)}>
      {f < 177 ? (
        <div style={{ width: "100%", textAlign: "center", opacity: interpolate(f, [164, 177], [1, 0], CL) }}>
          <Tag t="MARKET GOLD • GERAK CEPAT" c={C.a} mb={20} />

          {/* Grafik Volatilitas Tinggi */}
          <div
            style={{
              width: "100%",
              borderRadius: 30,
              backgroundColor: C.cd,
              border: `1.5px solid ${C.bd}`,
              padding: "20px 24px 16px",
              marginBottom: 28,
            }}
          >
            <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 12 })}>
              <span style={ts(BF, 21, 700, C.tx)}>Volatilitas Intraday</span>
              <span style={ts(BF, 19, 800, C.a)}>NAIK-TURUN CEPAT</span>
            </div>
            <svg width="100%" viewBox="0 0 700 180" style={{ display: "block" }}>
              {VOL_BARS.map((bh, i) => {
                const anim = 0.65 + 0.35 * Math.sin(f * 0.28 + i * 0.9);
                const h = bh * anim;
                const col = i % 2 === 0 ? C.g : C.r;
                const cy = 90 - h / 2;
                return (
                  <g key={i}>
                    <line x1={26 + i * 43} y1={cy - 14} x2={26 + i * 43} y2={cy + h + 14} stroke={col} strokeWidth={3} opacity={0.65} />
                    <rect x={16 + i * 43} y={cy} width={20} height={Math.max(12, h)} rx={4} fill={col} />
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={ts(BF, 32, 600, C.mu, { marginBottom: 12 })}>Musuh terberat bukan</div>
          <div style={{ position: "relative", display: "inline-block", ...ts(HF, 64, 700, "rgba(245,245,247,.52)", { marginBottom: 30 }) }}>
            Grafik Market
            <div style={ab({ left: -10, top: "52%", height: 8, width: `${st * 1.04}%`, backgroundColor: C.r, borderRadius: 99 })} />
          </div>

          {f >= 120 && (
            <div
              style={{
                padding: "30px 30px",
                borderRadius: 32,
                backgroundColor: C.cd,
                border: `2px solid ${C.g}`,
                boxShadow: "0 0 60px rgba(212,175,55,.24)",
                opacity: dc,
                transform: `scale(${0.9 + 0.1 * dc})`,
              }}
            >
              <div style={ts(BF, 24, 600, C.mu, { marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" })}>
                Melainkan
              </div>
              <div style={{ ...ts(HF, 62, 800, C.g, { lineHeight: 1.12 }), ...GT }}>
                DISIPLIN
                <br />
                SENDIRI.
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ width: "100%", textAlign: "center" }}>
          <Tag t="PERAN ROBOT TRADING" mb={20} />

          {/* Grafik Perbandingan 2 Kurva */}
          <div
            style={{
              width: "100%",
              borderRadius: 30,
              backgroundColor: C.cd,
              border: `1.5px solid ${C.bd}`,
              padding: "20px 24px 16px",
              marginBottom: 22,
            }}
          >
            <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 10 })}>
              <span style={ts(BF, 19, 800, C.r)}>--- Tanpa Aturan (Emosi)</span>
              <span style={ts(BF, 19, 800, C.g)}>— Aturan Konsisten</span>
            </div>
            <svg width="100%" viewBox="0 0 740 270" style={{ display: "block" }}>
              {[50, 130, 210].map((y) => (
                <line key={y} x1={16} y1={y} x2={724} y2={y} stroke="rgba(255,255,255,.07)" strokeWidth={1.5} />
              ))}
              {/* Kurva emosi naik-turun liar */}
              <path
                d="M24 132 L82 88 L130 182 L188 106 L236 216 L288 148 L342 232 L408 158 L460 246 L542 184 L616 252 L714 224"
                fill="none"
                stroke={C.r}
                strokeWidth={5}
                strokeDasharray="10 7"
                strokeLinecap="round"
                pathLength={100}
                strokeDashoffset={100 - ei(f, 180, 236, 0, 100)}
              />
              {/* Kurva disiplin tenang (realistis ada pullback kecil) */}
              <path
                d="M24 132 L102 122 L160 134 L238 110 L302 120 L388 94 L458 104 L548 78 L624 88 L714 62"
                fill="none"
                stroke={C.g}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={100}
                strokeDashoffset={100 - ei(f, 252, 316, 0, 100)}
              />
              {f >= 312 && <circle cx={714} cy={62} r={9} fill={C.gb} stroke={C.bg} strokeWidth={3} />}
            </svg>
          </div>

          <div style={rowS("rgba(255,255,255,.04)", `1.5px solid ${C.bs}`, p1)}>
            <div style={icS(C.rs, C.r)}>✕</div>
            <div style={ts(HF, 34, 700, C.mu, { textAlign: "left" })}>Bukan bikin kaya instan</div>
          </div>

          {f >= 282 && (
            <div style={rowS(C.cd, `2px solid ${C.bd}`, p2)}>
              <div style={icS("rgba(212,175,55,.18)", C.gb)}>✓</div>
              <div style={ts(HF, 34, 700, C.tx, { textAlign: "left" })}>Menjaga aturan tetap jalan</div>
            </div>
          )}

          {/* Diagram Alur Singkat */}
          <div style={fx("row", 10, { width: "100%", justifyContent: "space-between", marginTop: 18, marginBottom: 24 })}>
            {["SINYAL", "HITUNG RISIKO", "HARD SL & TP"].map((step, i) => {
              const on = f >= 290 + i * 16;
              return (
                <React.Fragment key={step}>
                  <div
                    style={{
                      flex: 1,
                      padding: "14px 8px",
                      borderRadius: 16,
                      backgroundColor: on ? "rgba(212,175,55,.14)" : C.cd2,
                      border: `1.5px solid ${on ? C.g : C.bs}`,
                      ...ts(BF, 17, 800, on ? C.gb : C.mu),
                    }}
                  >
                    {step}
                  </div>
                  {i < 2 && <span style={ts(HF, 22, 800, on ? C.g : C.mu)}>→</span>}
                </React.Fragment>
              );
            })}
          </div>

          {f >= 344 && (
            <div
              style={{
                ...ts(HF, 76, 800, C.g, { letterSpacing: 2 }),
                opacity: ne,
                transform: `scale(${1.15 - 0.15 * ne})`,
                ...GT,
              }}
            >
              TANPA EMOSI.
            </div>
          )}
        </div>
      )}
    </Box>
  );
};

// === SCENE 5: LOGO + 3 MINI-UI ANIMASI GRAFIK ===
const MiniLockChart: React.FC<{ f: number }> = ({ f }) => {
  const locked = f >= 86;
  return (
    <svg width="210" height="122" viewBox="0 0 210 122" style={{ flexShrink: 0 }}>
      <rect x={4} y={4} width={202} height={114} rx={16} fill="rgba(11,12,16,.75)" stroke="rgba(212,175,55,.25)" strokeWidth={1.5} />
      <line x1={16} y1={26} x2={194} y2={26} stroke={C.gn} strokeWidth={2.5} strokeDasharray="6 4" />
      <line x1={16} y1={62} x2={194} y2={62} stroke={C.g} strokeWidth={2} strokeDasharray="5 5" />
      <line x1={16} y1={96} x2={194} y2={96} stroke={C.r} strokeWidth={2.5} strokeDasharray="6 4" />
      {[
        [36, 56, 76, 66, 0], [64, 46, 68, 52, 1], [92, 42, 60, 48, 0], [120, 34, 54, 40, 1], [148, 28, 48, 34, 1],
      ].map(([x, hi, lo, top, bull], i) => (
        <g key={i}>
          <line x1={x} y1={hi} x2={x} y2={lo} stroke={bull ? C.gn : C.r} strokeWidth={2.5} />
          <rect x={x - 7} y={top} width={14} height={14} rx={2} fill={bull ? C.gn : C.r} />
        </g>
      ))}
      <g transform="translate(174, 62)">
        <circle cx={0} cy={0} r={22} fill={locked ? C.g : C.cd} stroke={C.gb} strokeWidth={2} />
        <path d="M-7 -2 V-8 A7 7 0 0 1 7 -8 V-2" fill="none" stroke={locked ? "#111" : C.gb} strokeWidth={3} />
        <rect x={-10} y={-2} width={20} height={14} rx={3} fill={locked ? "#111" : C.gb} />
      </g>
    </svg>
  );
};

const MiniRiskSlider: React.FC<{ f: number }> = ({ f }) => {
  const pos = ei(f, 162, 200, 18, 66);
  const pctVal = pos < 35 ? "0.5%" : pos < 55 ? "0.75%" : "1.0%";
  return (
    <div
      style={{
        width: 210,
        height: 122,
        borderRadius: 16,
        backgroundColor: "rgba(11,12,16,.75)",
        border: `1.5px solid ${C.bd}`,
        padding: "16px 16px",
        flexShrink: 0,
        ...fx("column", 12, { justifyContent: "center" }),
      }}
    >
      <div style={fx("row", 0, { width: "100%", justifyContent: "space-between" })}>
        <span style={ts(BF, 15, 700, C.mu)}>RISK / TRADE</span>
        <span style={ts(HF, 22, 800, C.gb)}>{pctVal}</span>
      </div>
      <div style={{ position: "relative", width: "100%", height: 12, borderRadius: 99, backgroundColor: "rgba(255,255,255,.12)" }}>
        <div style={{ height: "100%", width: `${pos}%`, borderRadius: 99, background: `linear-gradient(90deg,${C.gd},${C.gb})` }} />
        <div
          style={ab({
            top: -8,
            left: `calc(${pos}% - 14px)`,
            width: 28,
            height: 28,
            borderRadius: "50%",
            backgroundColor: C.gb,
            border: "3px solid #111",
            boxShadow: "0 0 14px rgba(212,175,55,.75)",
          })}
        />
      </div>
      <div style={ts(BF, 13, 700, C.gn)}>● AUTO LOT READY</div>
    </div>
  );
};

const MiniBounceSL: React.FC<{ f: number }> = ({ f }) => {
  // Garis coba ditarik turun lalu langsung memantul balik
  const cycle = Math.max(0, f - 255) % 45;
  const pull = cycle < 10 ? ei(cycle, 0, 10, 0, 26) : cycle < 20 ? ei(cycle, 10, 20, 26, 0) : 0;
  return (
    <svg width="210" height="122" viewBox="0 0 210 122" style={{ flexShrink: 0 }}>
      <rect x={4} y={4} width={202} height={114} rx={16} fill="rgba(11,12,16,.75)" stroke="rgba(212,175,55,.25)" strokeWidth={1.5} />
      <line x1={18} y1={52} x2={192} y2={52} stroke="rgba(212,175,55,.35)" strokeWidth={2} strokeDasharray="4 4" />
      <line x1={18} y1={52 + pull} x2={192} y2={52 + pull} stroke={pull > 4 ? C.r : C.g} strokeWidth={4.5} strokeDasharray="10 6" />
      <rect x={120} y={52 + pull - 15} width={70} height={30} rx={15} fill={pull > 4 ? C.r : C.g} />
      <text x={155} y={52 + pull + 6} textAnchor="middle" fill="#111" fontFamily={BF} fontSize={14} fontWeight={800}>
        {pull > 4 ? "BLOK!" : "LOCK"}
      </text>
      <path d={`M64 ${60 + pull * 0.4} L64 ${86 + pull * 0.4}`} stroke={pull > 4 ? C.r : C.mu} strokeWidth={3} strokeDasharray="4 3" />
      <text x={24} y={102} fill={pull > 4 ? C.r : C.gn} fontFamily={BF} fontSize={14} fontWeight={700}>
        {pull > 4 ? "DITOLAK ✕" : "SL TETAP ✓"}
      </text>
    </svg>
  );
};

const FTS = [
  [55, "01", "Hard Stop Loss & TP", "Wajib terpasang di setiap posisi"],
  [148, "02", "Pengaturan Simpel", "Cukup atur risiko"],
  [240, "03", "Tanpa Geser Garis", "Aturan konsisten tanpa iseng"],
] as const;

const S5: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const li = sp(f, fps, 0, 17, 290);
  const doneCount = (f >= 55 ? 1 : 0) + (f >= 148 ? 1 : 0) + (f >= 240 ? 1 : 0);

  return (
    <Box o={interpolate(f, [329, 343], [1, 0], CL)}>
      <div style={fx("column", 0, { marginBottom: 28, opacity: li, transform: `scale(${0.92 + 0.08 * li})` })}>
        <Img
          src={staticFile("logo.png")}
          style={{ width: 290, height: 215, objectFit: "contain", filter: "drop-shadow(0 10px 28px rgba(212,175,55,.3))" }}
        />
        <div style={ts(BF, 21, 700, C.gb, { marginTop: 8, letterSpacing: 4 })}>DIBUAT UNTUK DISIPLIN</div>
      </div>

      <div style={fx("column", 20, { width: "100%", alignItems: "stretch" })}>
        {FTS.map(([st, n, ti, sb], i) => {
          if (f < st) return null;
          const p = sp(f, fps, st, 16, 300);
          return (
            <div
              key={n}
              style={fx("row", 18, {
                justifyContent: "space-between",
                padding: "20px 22px",
                borderRadius: 28,
                backgroundColor: C.cd,
                border: `1.5px solid ${C.bd}`,
                boxShadow: "0 16px 40px rgba(0,0,0,.4)",
                opacity: p,
                transform: `translateY(${(1 - p) * 26}px)`,
              })}
            >
              <div style={fx("column", 8, { alignItems: "flex-start", flex: 1 })}>
                <div style={fx("row", 10)}>
                  <span
                    style={{
                      ...ts(HF, 20, 800, C.g),
                      backgroundColor: "rgba(212,175,55,.15)",
                      padding: "4px 12px",
                      borderRadius: 10,
                    }}
                  >
                    {n}
                  </span>
                  <span style={ts(HF, 29, 800, C.tx, { lineHeight: 1.15, textAlign: "left" })}>{ti}</span>
                </div>
                <div style={ts(BF, 23, 400, C.mu, { textAlign: "left", lineHeight: 1.3 })}>{sb}</div>
              </div>
              {i === 0 ? <MiniLockChart f={f} /> : i === 1 ? <MiniRiskSlider f={f} /> : <MiniBounceSL f={f} />}
            </div>
          );
        })}
      </div>

      {/* Bar status progres aturan */}
      <div
        style={{
          marginTop: 26,
          width: "100%",
          padding: "16px 24px",
          borderRadius: 20,
          backgroundColor: C.cd2,
          border: `1.5px solid ${C.bs}`,
          ...fx("row", 0, { justifyContent: "space-between" }),
        }}
      >
        <span style={ts(BF, 19, 700, C.mu)}>SISTEM DISIPLIN</span>
        <div style={fx("row", 8)}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 44,
                height: 10,
                borderRadius: 99,
                backgroundColor: i < doneCount ? C.g : "rgba(255,255,255,.12)",
              }}
            />
          ))}
        </div>
        <span style={ts(HF, 20, 800, doneCount === 3 ? C.gn : C.gb)}>{doneCount}/3 AKTIF</span>
      </div>
    </Box>
  );
};

// === SCENE 6: HERO LOGO + 3 BADGE RINGKAS + CTA ===
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = sp(f, fps, 0, 17, 290);
  const lg = sp(f, fps, 60, 16, 280);
  const ct = sp(f, fps, 128, 15, 320);
  const pl = f >= 145 ? 1 + Math.sin((f - 145) / 6) * 0.032 : 1;
  const arrowX = Math.sin(f / 5) * 6;
  const rot = f * 0.6;

  return (
    <Box o={interpolate(f, [211, 229], [1, 0], CL)}>
      <div
        style={{
          ...ts(BF, 24, 700, C.a),
          backgroundColor: "rgba(240,168,75,.14)",
          border: "1.5px solid rgba(240,168,75,.5)",
          padding: "14px 30px",
          borderRadius: 999,
          marginBottom: 38,
          ...fx("row", 12),
          opacity: w,
          transform: `translateY(${(1 - w) * -18}px)`,
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M12 3L2 20h20L12 3z" stroke={C.a} strokeWidth={2.2} strokeLinejoin="round" />
          <path d="M12 9v5M12 17h.01" stroke={C.a} strokeWidth={2.4} strokeLinecap="round" />
        </svg>
        Ingat: Trading tetap berisiko tinggi
      </div>

      {f >= 60 && (
        <div style={fx("column", 0, { opacity: lg, transform: `scale(${0.9 + 0.1 * lg})` })}>
          <div style={{ position: "relative", width: 460, height: 360, ...fx("row", 0, { justifyContent: "center" }) }}>
            {/* Ring radar emas berputar halus */}
            <svg width="460" height="360" viewBox="0 0 460 360" style={ab({ inset: 0 })}>
              <g transform={`translate(230, 180) rotate(${rot})`}>
                <circle cx={0} cy={0} r={168} fill="none" stroke="rgba(212,175,55,.22)" strokeWidth={2} strokeDasharray="12 14" />
              </g>
              <g transform={`translate(230, 180) rotate(${-rot * 0.7})`}>
                <circle cx={0} cy={0} r={138} fill="none" stroke="rgba(212,175,55,.35)" strokeWidth={2.5} strokeDasharray="52 38" />
              </g>
            </svg>
            <Img
              src={staticFile("logo.png")}
              style={{ width: 400, height: 298, objectFit: "contain", position: "relative", filter: "drop-shadow(0 16px 42px rgba(212,175,55,.38))" }}
            />
          </div>

          <div style={ts(BF, 34, 600, C.tx, { marginTop: 18, textAlign: "center", lineHeight: 1.3 })}>
            Penasaran detailnya
            <br />
            secara realistis?
          </div>

          {/* 3 Badge Ringkas */}
          <div style={fx("row", 12, { width: "100%", marginTop: 28, justifyContent: "center" })}>
            {["Hard SL & TP", "Atur Risiko", "Tanpa Geser"].map((lbl, i) => {
              const bp = sp(f, fps, 92 + i * 7, 16, 320);
              return (
                <div
                  key={lbl}
                  style={{
                    flex: 1,
                    padding: "14px 8px",
                    borderRadius: 18,
                    backgroundColor: C.cd,
                    border: `1.5px solid ${C.bd}`,
                    textAlign: "center",
                    ...ts(BF, 20, 700, C.gb),
                    opacity: bp,
                    transform: `translateY(${(1 - bp) * 16}px)`,
                  }}
                >
                  ✓ {lbl}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {f >= 128 && (
        <div
          style={{
            marginTop: 34,
            padding: "26px 48px",
            borderRadius: 999,
            background: `linear-gradient(135deg,${C.gb},${C.g} 55%,${C.gd})`,
            ...ts(HF, 33, 800, "#111216", { letterSpacing: 1.5 }),
            boxShadow: "0 16px 50px rgba(212,175,55,.42)",
            opacity: ct,
            transform: `scale(${(0.9 + 0.1 * ct) * pl})`,
            ...fx("row", 14),
          }}
        >
          <span>CEK DETAIL DI LINK BIO</span>
          <span style={{ display: "inline-block", transform: `translateX(${arrowX}px)` }}>→</span>
        </div>
      )}

      <div
        style={ts(BF, 21, 400, "rgba(161,167,181,.82)", {
          marginTop: 34,
          textAlign: "center",
          lineHeight: 1.4,
          opacity: ct,
        })}
      >
        Konten edukasi • Hasil masa lalu tidak menjamin profit di masa depan
      </div>
    </Box>
  );
};

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <Audio src={staticFile("vo.mp3")} volume={1} />
    <Sequence from={0} durationInFrames={263}><S1 /></Sequence>
    <Sequence from={263} durationInFrames={365}><S2 /></Sequence>
    <Sequence from={628} durationInFrames={270}><S3 /></Sequence>
    <Sequence from={898} durationInFrames={420}><S4 /></Sequence>
    <Sequence from={1318} durationInFrames={343}><S5 /></Sequence>
    <Sequence from={1661} durationInFrames={229}><S6 /></Sequence>
    <TopHud />
    <Subs />
  </AbsoluteFill>
);
