import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Le camp en vue isométrique. Chaque bâtiment ouvre une partie du jeu et le donjon grandit avec le niveau. */
const U = 34;
const at = (x: number, y: number, z = 0): [number, number] => [(x - y) * U * 0.87, (x + y) * U * 0.5 - z * U];
const poly = (...pts: [number, number][]) => pts.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ");

type Stone = { top: string; left: string; right: string };
const STONE: Stone = { top: "#4a4146", left: "#2c2529", right: "#1f1a1d" };
const DARK: Stone = { top: "#3a3236", left: "#241e21", right: "#191517" };
const RED: Stone = { top: "#c22430", left: "#8f1621", right: "#650e17" };

interface BoxProps { x: number; y: number; z?: number; w: number; d: number; h: number; c?: Stone }

const Box = ({ x, y, z = 0, w, d, h, c = STONE }: BoxProps) => (
  <g>
    <polygon points={poly(at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h))} fill={c.left} />
    <polygon points={poly(at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h))} fill={c.right} />
    <polygon points={poly(at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h))} fill={c.top} />
  </g>
);

/** Toit pointu. */
const Spire = ({ x, y, z, w, h }: { x: number; y: number; z: number; w: number; h: number }) => {
  const tip = at(x + w / 2, y + w / 2, z + h);
  return (
    <g>
      <polygon points={poly(at(x, y + w, z), at(x + w, y + w, z), tip)} fill={RED.left} />
      <polygon points={poly(at(x + w, y, z), at(x + w, y + w, z), tip)} fill={RED.right} />
    </g>
  );
};

const Crenels = ({ x, y, z, w, d, c }: { x: number; y: number; z: number; w: number; d: number; c?: Stone }) => {
  const s = 0.24;
  const steps = (len: number) => Array.from({ length: Math.floor((len - s) / 0.5) + 1 }, (_, i) => i * ((len - s) / Math.floor((len - s) / 0.5)));
  return (
    <g>
      {steps(w).map((o) => <Box key={`a${o}`} x={x + o} y={y} z={z} w={s} d={s} h={0.22} c={c} />)}
      {steps(d).slice(1).map((o) => <Box key={`b${o}`} x={x} y={y + o} z={z} w={s} d={s} h={0.22} c={c} />)}
      {steps(d).slice(1).map((o) => <Box key={`c${o}`} x={x + w - s} y={y + o} z={z} w={s} d={s} h={0.22} c={c} />)}
      {steps(w).slice(1, -1).map((o) => <Box key={`d${o}`} x={x + o} y={y + d - s} z={z} w={s} d={s} h={0.22} c={c} />)}
    </g>
  );
};

const Fire = ({ p: [x, y], r = 26 }: { p: [number, number]; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="url(#lueur)" />
    <path d={`M${x} ${y - 9}c5 5 5 8 4 10a4.5 4.5 0 0 1-8 0c-1-3 2-4 4-10Z`} fill="#ff8a4a" />
  </g>
);

const Emblem = ({ p: [x, y], s = 1 }: { p: [number, number]; s?: number }) => (
  <g transform={`translate(${x - 20 * s} ${y - 24 * s}) scale(${s})`}>
    <path d="M20 1 38 7v17c0 11-8 18-18 23C10 42 2 35 2 24V7Z" fill="#7a111b" stroke="#c9cdd4" strokeWidth="2.5" />
    <path d="M20 5v37c8-4 14-10 14-19V10Z" fill="#c81f2c" />
  </g>
);

const Building = ({ to, label, children }: { to: string; label: string; children: ReactNode }) => (
  <Link to={to} aria-label={label} className="outline-none transition-[filter] duration-150 hover:brightness-150 focus-visible:brightness-150">{children}</Link>
);

/** Dessinée après tout le reste, pour rester lisible devant les remparts. */
const Label = ({ p: [x, y], children }: { p: [number, number]; children: string }) => {
  const width = children.length * 10.5 + 26;
  return (
    <g className="pointer-events-none" aria-hidden="true">
      <rect x={x - width / 2} y={y - 16} width={width} height={32} rx={5} fill="#120d0e" stroke="hsl(354 40% 38%)" strokeWidth={1.5} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize={21} fill="#f0ebe6" className="font-display">{children}</text>
    </g>
  );
};

/** Rempart le long d'un axe, avec créneaux. */
const Wall = ({ x, y, w, d, h }: { x: number; y: number; w: number; d: number; h: number }) => (
  <g>
    <Box x={x} y={y} w={w} d={d} h={h} c={DARK} />
    {Array.from({ length: Math.floor(Math.max(w, d) / 0.6) }, (_, i) => (
      <Box key={i} x={x + (w > d ? i * 0.6 : 0)} y={y + (w > d ? 0 : i * 0.6)} z={h} w={0.3} d={0.3} h={0.2} c={DARK} />
    ))}
  </g>
);

const Tower = ({ x, y, h, roof }: { x: number; y: number; h: number; roof: boolean }) => (
  <g>
    <Box x={x} y={y} w={0.9} d={0.9} h={h} />
    {roof ? <Spire x={x - 0.1} y={y - 0.1} z={h} w={1.1} h={1} /> : <Crenels x={x} y={y} z={h} w={0.9} d={0.9} />}
  </g>
);

export const Village = ({ level, className }: { level: number; className?: string }) => {
  const grow = Math.min(level - 1, 12);
  const keep = 2 + grow * 0.13;
  const wall = 0.4 + Math.min(grow, 6) * 0.07;
  const roofs = level >= 4;
  const [ax, ay] = at(7.2, 7.2);
  return (
    <svg viewBox="-312 -112 624 500" className={className} role="group" aria-label={`Ton camp, niveau ${level}`}>
      <defs>
        <radialGradient id="lueur">
          <stop offset="0" stopColor="#ff6a35" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff6a35" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sol" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#3b2225" />
          <stop offset="1" stopColor="#1b1314" />
        </radialGradient>
      </defs>

      <polygon points={poly(at(-0.2, 10.2, -0.5), at(10.2, 10.2, -0.5), at(10.2, -0.2, -0.5), at(10.2, -0.2), at(-0.2, 10.2))} fill="#0b0708" />
      <polygon points={poly(at(-0.2, -0.2), at(10.2, -0.2), at(10.2, 10.2), at(-0.2, 10.2))} fill="url(#sol)" />
      {/* Chemins */}
      <polygon points={poly(at(4.7, 6), at(5.7, 6), at(5.7, 10), at(4.7, 10))} fill="#4a3032" opacity="0.6" />
      <polygon points={poly(at(3, 7.2), at(8, 7.2), at(8, 7.9), at(3, 7.9))} fill="#4a3032" opacity="0.6" />

      <Wall x={0.5} y={0.1} w={9} d={0.3} h={wall} />
      <Wall x={0.1} y={0.5} w={0.3} d={9} h={wall} />
      <Tower x={0} y={0} h={wall + 0.7} roof={roofs} />

      <Building to="/leaderboard" label="Classement">
        <Box x={7} y={1.2} w={1.4} d={1.4} h={2.3} />
        <Crenels x={6.9} y={1.1} z={2.3} w={1.6} d={1.6} />
        <Spire x={7.15} y={1.35} z={2.4} w={1.1} h={1.5} />
        <Emblem p={at(8.4, 1.9, 1.35)} s={0.6} />
      </Building>

      <Building to="/profile" label={`Donjon niv. ${level}`}>
        <Box x={3.4} y={3.4} w={2.4} d={2.4} h={keep} />
        <Crenels x={3.4} y={3.4} z={keep} w={2.4} d={2.4} />
        <Box x={4} y={4} z={keep} w={1.2} d={1.2} h={1} />
        <Spire x={3.9} y={3.9} z={keep + 1} w={1.4} h={1.3} />
        <Emblem p={at(4.6, 5.8, keep * 0.62)} s={0.85} />
        <Emblem p={at(5.8, 4.6, keep * 0.62)} s={0.85} />
        <Fire p={at(3.7, 5.8, keep * 0.45)} />
        <Fire p={at(5.8, 3.7, keep * 0.45)} />
      </Building>

      <Building to="/formations" label="Formations">
        <Box x={1.2} y={6.2} w={2.6} d={1.7} h={1.05} />
        {/* Toit à deux pans */}
        <polygon points={poly(at(1.05, 8.05, 1), at(3.95, 8.05, 1), at(3.95, 7.05, 2.1), at(1.05, 7.05, 2.1))} fill={RED.left} />
        <polygon points={poly(at(3.95, 8.05, 1), at(3.95, 6.05, 1), at(3.95, 7.05, 2.1))} fill={RED.right} />
        <polygon points={poly(at(2.1, 7.9), at(2.8, 7.9), at(2.8, 7.9, 0.75), at(2.1, 7.9, 0.75))} fill="#0d0809" />
        <Fire p={at(3.3, 7.9, 0.5)} r={20} />
      </Building>

      <Building to="/arena" label="Arène">
        {/* Colisée */}
        <path d={`M${ax - 78} ${ay - 30}v30a78 45 0 0 0 156 0v-30Z`} fill={STONE.left} />
        <path d={`M${ax} ${ay + 45}a78 45 0 0 0 78 -45v-30h-78Z`} fill={STONE.right} />
        {[-60, -36, -12, 12, 36, 60].map((dx) => {
          const base = ay + 45 * Math.sqrt(1 - (dx / 78) ** 2) - 5;
          return <path key={dx} d={`M${ax + dx - 6} ${base}v-13a6 6 0 0 1 12 0v13Z`} fill="#0d0809" />;
        })}
        <ellipse cx={ax} cy={ay - 30} rx={78} ry={45} fill={STONE.top} />
        <ellipse cx={ax} cy={ay - 30} rx={62} ry={35} fill="#140e10" />
        <ellipse cx={ax} cy={ay - 23} rx={52} ry={26} fill="#6d1a20" />
        <Emblem p={[ax, ay - 24]} s={0.7} />
        <Fire p={[ax - 70, ay - 34]} />
        <Fire p={[ax + 70, ay - 34]} />
      </Building>

      <Tower x={9.1} y={0} h={wall + 0.7} roof={roofs} />
      <Tower x={0} y={9.1} h={wall + 0.7} roof={roofs} />
      <Wall x={9.6} y={1} w={0.3} d={8.4} h={wall} />
      <Wall x={1} y={9.6} w={3.4} d={0.3} h={wall} />
      <Wall x={6} y={9.6} w={3.4} d={0.3} h={wall} />
      <Tower x={9.1} y={9.1} h={wall + 0.7} roof={false} />

      <Label p={at(8.1, 2.7)}>Classement</Label>
      <Label p={at(2.6, 8.2)}>Formations</Label>
      <Label p={[0, 158]}>{`Donjon niv. ${level}`}</Label>
      <Label p={[0, ay + 40]}>Arène</Label>
    </svg>
  );
};
