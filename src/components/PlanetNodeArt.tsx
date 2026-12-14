export type PlanetArchetype =
  | 'earth'
  | 'saturn'
  | 'jupiter'
  | 'mars'
  | 'venus'
  | 'kepler'
  | 'mercury'
  | 'io'
  | 'cobalt'
  | 'ceres'
  | 'callisto'
  | 'triton'
  | 'gliese'
  | 'pluto'
  | 'neptune'
  | 'nebula'
  | 'uranus'
  | 'titan'
  | 'europa';

export interface PlanetThemeSpec {
  archetype: PlanetArchetype;
  planetName: string;
  bodyStops: [string, string, string];
  atmosphereColor: string;
  rimStroke: string;
  ringColor?: string;
  ringSecondary?: string;
  ringTilt?: number;
}

export const NODE_PLANET_MAP: Record<string, PlanetThemeSpec> = {
  kalidas: {
    archetype: 'earth',
    planetName: 'Earth',
    bodyStops: ['#38A3E8', '#155A9C', '#061B3A'],
    atmosphereColor: '#38BDF8',
    rimStroke: '#7DD3FC',
  },
  'roles-responsibilities': {
    archetype: 'saturn',
    planetName: 'Saturn',
    bodyStops: ['#F7DBA0', '#C48A3B', '#4A2B0C'],
    atmosphereColor: '#F5B82E',
    rimStroke: '#FDE68A',
    ringColor: '#F6D37B',
    ringSecondary: '#C8923E',
    ringTilt: -18,
  },
  'experience-hub': {
    archetype: 'jupiter',
    planetName: 'Jupiter',
    bodyStops: ['#F1C89A', '#BA6D3A', '#47210D'],
    atmosphereColor: '#F59E0B',
    rimStroke: '#FCD34D',
  },
  'exp-comcast': {
    archetype: 'mars',
    planetName: 'Mars',
    bodyStops: ['#E87A4E', '#A83A1F', '#3B1008'],
    atmosphereColor: '#F97316',
    rimStroke: '#FDBA74',
  },
  'exp-nike': {
    archetype: 'venus',
    planetName: 'Venus',
    bodyStops: ['#F8CF78', '#C97B23', '#492507'],
    atmosphereColor: '#F5B82E',
    rimStroke: '#FDE68A',
  },
  'exp-walmart': {
    archetype: 'kepler',
    planetName: 'Kepler-22b',
    bodyStops: ['#34D399', '#0F766E', '#042F2E'],
    atmosphereColor: '#2DD4BF',
    rimStroke: '#5EEAD4',
  },
  'exp-vsp': {
    archetype: 'mercury',
    planetName: 'Mercury',
    bodyStops: ['#CBD5E1', '#64748B', '#1E293B'],
    atmosphereColor: '#94A3B8',
    rimStroke: '#CBD5E1',
  },
  'exp-nationwide': {
    archetype: 'io',
    planetName: 'Io',
    bodyStops: ['#FDE047', '#CA8A04', '#422006'],
    atmosphereColor: '#EAB308',
    rimStroke: '#FEF08A',
  },
  'exp-cognizant': {
    archetype: 'cobalt',
    planetName: 'HD-189733b',
    bodyStops: ['#60A5FA', '#1E40AF', '#0B1642'],
    atmosphereColor: '#3B82F6',
    rimStroke: '#93C5FD',
  },
  'exp-csc': {
    archetype: 'ceres',
    planetName: 'Ceres',
    bodyStops: ['#A7F3D0', '#475569', '#1E293B'],
    atmosphereColor: '#6EE7B7',
    rimStroke: '#A7F3D0',
  },
  'exp-fis': {
    archetype: 'callisto',
    planetName: 'Callisto',
    bodyStops: ['#FDBA74', '#7C2D12', '#261009'],
    atmosphereColor: '#F97316',
    rimStroke: '#FED7AA',
    ringColor: '#FDBA74',
    ringSecondary: '#9A3412',
    ringTilt: 22,
  },
  'exp-inautix': {
    archetype: 'triton',
    planetName: 'Triton',
    bodyStops: ['#FBCFE8', '#9D174D', '#3B0726'],
    atmosphereColor: '#F472B6',
    rimStroke: '#FBCFE8',
  },
  'exp-igate': {
    archetype: 'gliese',
    planetName: 'Gliese-581',
    bodyStops: ['#6EE7B7', '#047857', '#022C22'],
    atmosphereColor: '#10B981',
    rimStroke: '#A7F3D0',
  },
  'exp-quscient': {
    archetype: 'pluto',
    planetName: 'Pluto',
    bodyStops: ['#F5D0A9', '#8C5A3C', '#2B1911'],
    atmosphereColor: '#FDBA74',
    rimStroke: '#FDE68A',
  },
  'skills-hub': {
    archetype: 'neptune',
    planetName: 'Neptune',
    bodyStops: ['#38BDF8', '#1D4ED8', '#0A1647'],
    atmosphereColor: '#38BDF8',
    rimStroke: '#93C5FD',
    ringColor: '#93C5FD',
    ringSecondary: '#38BDF8',
    ringTilt: 14,
  },
  'skill-ai': {
    archetype: 'nebula',
    planetName: 'Proxima',
    bodyStops: ['#C084FC', '#6D28D9', '#1D0A47'],
    atmosphereColor: '#A855F7',
    rimStroke: '#D8B4FE',
    ringColor: '#D8B4FE',
    ringSecondary: '#818CF8',
    ringTilt: -24,
  },
  'skill-frontend': {
    archetype: 'uranus',
    planetName: 'Uranus',
    bodyStops: ['#7DD3FC', '#0891B2', '#082F49'],
    atmosphereColor: '#22D3EE',
    rimStroke: '#A5F3FC',
    ringColor: '#A5F3FC',
    ringSecondary: '#38BDF8',
    ringTilt: 58,
  },
  'skill-backend': {
    archetype: 'titan',
    planetName: 'Titan',
    bodyStops: ['#FDBA74', '#B45309', '#3B1707'],
    atmosphereColor: '#FB923C',
    rimStroke: '#FED7AA',
  },
  'skill-cloud-events': {
    archetype: 'europa',
    planetName: 'Europa',
    bodyStops: ['#BAE6FD', '#0284C7', '#082342'],
    atmosphereColor: '#38BDF8',
    rimStroke: '#BAE6FD',
  },
};

export function getPlanetSpec(nodeId: string): PlanetThemeSpec {
  return NODE_PLANET_MAP[nodeId] ?? NODE_PLANET_MAP['skills-hub'];
}

/** Shared SVG <defs> for all planetary gradients, clip paths, terminator shadows & text legibility scrim */
export function PlanetSvgDefs({
  nodes,
}: {
  nodes: { id: string; radius: number }[];
}) {
  return (
    <>
      {/* 3D spherical terminator shadow (casts realistic night crescent on lower-right) */}
      <radialGradient id="planet-terminator" cx="28%" cy="24%" r="76%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="46%" stopColor="#000000" stopOpacity="0" />
        <stop offset="78%" stopColor="#020614" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#01030B" stopOpacity="0.82" />
      </radialGradient>

      {/* Soft centered scrim so 2-line node text stays ultra-crisp across bright planetary textures */}
      <radialGradient id="planet-text-scrim" cx="50%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#030712" stopOpacity="0.62" />
        <stop offset="68%" stopColor="#030712" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#030712" stopOpacity="0" />
      </radialGradient>

      {/* Earth atmospheric Fresnel halo */}
      <radialGradient id="earth-atmo-halo" cx="50%" cy="50%" r="50%">
        <stop offset="62%" stopColor="#38BDF8" stopOpacity="0.46" />
        <stop offset="80%" stopColor="#0EA5E9" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
      </radialGradient>

      {nodes.map((node) => {
        const spec = getPlanetSpec(node.id);
        return (
          <g key={`defs-${node.id}`}>
            <clipPath id={`planet-clip-${node.id}`}>
              <circle cx="0" cy="0" r={node.radius} />
            </clipPath>

            <radialGradient id={`planet-body-${node.id}`} cx="32%" cy="28%" r="74%">
              <stop offset="0%" stopColor={spec.bodyStops[0]} />
              <stop offset="56%" stopColor={spec.bodyStops[1]} />
              <stop offset="100%" stopColor={spec.bodyStops[2]} />
            </radialGradient>

            <radialGradient id={`planet-corona-${node.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="45%" stopColor={spec.atmosphereColor} stopOpacity="0.36" />
              <stop offset="76%" stopColor={spec.atmosphereColor} stopOpacity="0.1" />
              <stop offset="100%" stopColor={spec.atmosphereColor} stopOpacity="0" />
            </radialGradient>
          </g>
        );
      })}
    </>
  );
}

interface PlanetNodeArtProps {
  nodeId: string;
  radius: number;
  isDark: boolean;
  isSelected: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
}

/** Renders a full sculptural planet: corona, back ring, clipped surface texture, terminator shadow, front ring & moon */
export function PlanetNodeArt({
  nodeId,
  radius: r,
  isDark,
  isSelected,
  isHovered,
  reducedMotion,
}: PlanetNodeArtProps) {
  const spec = getPlanetSpec(nodeId);
  const isEarth = spec.archetype === 'earth';
  const hasRing = Boolean(spec.ringColor);
  const ringRx = r * (spec.archetype === 'saturn' ? 1.68 : 1.48);
  const ringRy = r * (spec.archetype === 'saturn' ? 0.44 : 0.34);
  const ringTilt = spec.ringTilt ?? -18;

  const renderSurfaceDetails = () => {
    switch (spec.archetype) {
      case 'earth':
        return (
          <g className="pointer-events-none">
            {/* Deep ocean texture patch */}
            <circle cx={-r * 0.22} cy={-r * 0.15} r={r * 0.65} fill="#2584D0" opacity="0.28" />

            {/* North & South Americas inspired emerald/sage landmass (left side) */}
            <path
              d={`M ${-r * 0.72} ${-r * 0.42}
                  C ${-r * 0.48} ${-r * 0.68}, ${-r * 0.16} ${-r * 0.56}, ${-r * 0.22} ${-r * 0.22}
                  C ${-r * 0.26} ${-r * 0.04}, ${-r * 0.44} ${r * 0.02}, ${-r * 0.34} ${r * 0.16}
                  C ${-r * 0.18} ${r * 0.34}, ${-r * 0.32} ${r * 0.68}, ${-r * 0.56} ${r * 0.56}
                  C ${-r * 0.72} ${r * 0.36}, ${-r * 0.84} ${-r * 0.1}, ${-r * 0.72} ${-r * 0.42} Z`}
              fill="#34A867"
              opacity="0.92"
            />
            {/* Warm sunlit highland accent on Americas */}
            <path
              d={`M ${-r * 0.62} ${-r * 0.32}
                  C ${-r * 0.46} ${-r * 0.48}, ${-r * 0.32} ${-r * 0.36}, ${-r * 0.38} ${-r * 0.18}
                  C ${-r * 0.48} ${-r * 0.08}, ${-r * 0.65} ${-r * 0.16}, ${-r * 0.62} ${-r * 0.32} Z`}
              fill="#7ED98E"
              opacity="0.55"
            />

            {/* Eurasia & Africa inspired landmass (right side) */}
            <path
              d={`M ${r * 0.12} ${-r * 0.52}
                  C ${r * 0.42} ${-r * 0.64}, ${r * 0.82} ${-r * 0.42}, ${r * 0.78} ${-r * 0.08}
                  C ${r * 0.72} ${r * 0.14}, ${r * 0.46} ${r * 0.16}, ${r * 0.52} ${r * 0.36}
                  C ${r * 0.56} ${r * 0.58}, ${r * 0.28} ${r * 0.74}, ${r * 0.14} ${r * 0.52}
                  C ${r * 0.04} ${r * 0.32}, ${r * 0.14} ${r * 0.12}, ${r * 0.06} ${-r * 0.08}
                  C ${-r * 0.02} ${-r * 0.28}, ${-r * 0.04} ${-r * 0.42}, ${r * 0.12} ${-r * 0.52} Z`}
              fill="#2E9A5E"
              opacity="0.9"
            />
            {/* Sahara / warm golden plateau accent */}
            <ellipse
              cx={r * 0.34}
              cy={r * 0.06}
              rx={r * 0.18}
              ry={r * 0.11}
              transform="rotate(-12)"
              fill="#D4B46A"
              opacity="0.52"
            />

            {/* Greenland / northern island */}
            <ellipse
              cx={-r * 0.02}
              cy={-r * 0.68}
              rx={r * 0.16}
              ry={r * 0.09}
              fill="#86EFAC"
              opacity="0.65"
            />

            {/* Polar Ice Caps */}
            <ellipse cx="0" cy={-r * 0.92} rx={r * 0.52} ry={r * 0.16} fill="#F0F9FF" opacity="0.72" />
            <ellipse cx="0" cy={r * 0.94} rx={r * 0.44} ry={r * 0.14} fill="#E0F2FE" opacity="0.55" />

            {/* Translucent swirling cloud wisps */}
            <path
              d={`M ${-r * 0.85} ${-r * 0.12} Q ${-r * 0.2} ${-r * 0.32} ${r * 0.45} ${-r * 0.16} T ${r * 0.95} ${-r * 0.25}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={r * 0.11}
              strokeLinecap="round"
              opacity="0.34"
            />
            <path
              d={`M ${-r * 0.7} ${r * 0.38} Q ${0} ${r * 0.22} ${r * 0.72} ${r * 0.44}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={r * 0.09}
              strokeLinecap="round"
              opacity="0.28"
            />
            <path
              d={`M ${-r * 0.3} ${-r * 0.52} Q ${r * 0.15} ${-r * 0.44} ${r * 0.65} ${-r * 0.54}`}
              fill="none"
              stroke="#E0F2FE"
              strokeWidth={r * 0.07}
              strokeLinecap="round"
              opacity="0.32"
            />
          </g>
        );

      case 'saturn':
        return (
          <g className="pointer-events-none" transform={`rotate(${ringTilt})`}>
            <rect x={-r * 1.2} y={-r * 0.68} width={r * 2.4} height={r * 0.22} fill="#FEF3C7" opacity="0.3" />
            <rect x={-r * 1.2} y={-r * 0.34} width={r * 2.4} height={r * 0.18} fill="#D97706" opacity="0.28" />
            <rect x={-r * 1.2} y={-r * 0.05} width={r * 2.4} height={r * 0.24} fill="#FDE68A" opacity="0.24" />
            <rect x={-r * 1.2} y={r * 0.28} width={r * 2.4} height={r * 0.2} fill="#92400E" opacity="0.3" />
            <rect x={-r * 1.2} y={r * 0.56} width={r * 2.4} height={r * 0.16} fill="#FCD34D" opacity="0.22" />
          </g>
        );

      case 'jupiter':
        return (
          <g className="pointer-events-none" transform="rotate(-10)">
            <rect x={-r * 1.2} y={-r * 0.72} width={r * 2.4} height={r * 0.2} fill="#FFF7ED" opacity="0.34" />
            <rect x={-r * 1.2} y={-r * 0.42} width={r * 2.4} height={r * 0.22} fill="#9A3412" opacity="0.38" />
            <rect x={-r * 1.2} y={-r * 0.12} width={r * 2.4} height={r * 0.2} fill="#FED7AA" opacity="0.3" />
            <rect x={-r * 1.2} y={r * 0.18} width={r * 2.4} height={r * 0.24} fill="#C2410C" opacity="0.4" />
            <rect x={-r * 1.2} y={r * 0.5} width={r * 2.4} height={r * 0.2} fill="#FFEDD5" opacity="0.26" />
            {/* Great Red Spot storm */}
            <ellipse
              cx={r * 0.34}
              cy={r * 0.28}
              rx={r * 0.24}
              ry={r * 0.13}
              fill="#DC2626"
              opacity="0.62"
            />
            <ellipse
              cx={r * 0.32}
              cy={r * 0.27}
              rx={r * 0.14}
              ry={r * 0.07}
              fill="#FDBA74"
              opacity="0.45"
            />
          </g>
        );

      case 'mars':
        return (
          <g className="pointer-events-none">
            {/* Dark basaltic basins & Valles Marineris canyon */}
            <path
              d={`M ${-r * 0.55} ${-r * 0.18} Q ${0} ${-r * 0.05} ${r * 0.55} ${-r * 0.22}`}
              fill="none"
              stroke="#5C190B"
              strokeWidth={r * 0.1}
              strokeLinecap="round"
              opacity="0.48"
            />
            <circle cx={-r * 0.36} cy={-r * 0.38} r={r * 0.18} fill="#7C2D12" opacity="0.42" />
            <circle cx={r * 0.38} cy={r * 0.34} r={r * 0.22} fill="#6B1E0E" opacity="0.45" />
            <circle cx={-r * 0.24} cy={r * 0.44} r={r * 0.12} fill="#FDBA74" opacity="0.22" />
            {/* Polar frost cap */}
            <ellipse cx="0" cy={-r * 0.9} rx={r * 0.36} ry={r * 0.12} fill="#FFF7ED" opacity="0.52" />
          </g>
        );

      case 'venus':
        return (
          <g className="pointer-events-none" transform="rotate(-14)">
            <path
              d={`M ${-r} ${-r * 0.35} Q ${0} ${-r * 0.55} ${r} ${-r * 0.25}`}
              fill="none"
              stroke="#FEF08A"
              strokeWidth={r * 0.22}
              opacity="0.32"
            />
            <path
              d={`M ${-r} ${r * 0.08} Q ${0} ${r * 0.28} ${r} ${-r * 0.02}`}
              fill="none"
              stroke="#FDE68A"
              strokeWidth={r * 0.2}
              opacity="0.28"
            />
            <path
              d={`M ${-r} ${r * 0.48} Q ${0} ${r * 0.32} ${r} ${r * 0.52}`}
              fill="none"
              stroke="#92400E"
              strokeWidth={r * 0.18}
              opacity="0.32"
            />
          </g>
        );

      case 'kepler':
        return (
          <g className="pointer-events-none">
            {/* Lush teal ocean world archipelagos & bright cloud bands */}
            <ellipse cx={-r * 0.38} cy={-r * 0.22} rx={r * 0.28} ry={r * 0.18} transform="rotate(-20)" fill="#10B981" opacity="0.5" />
            <ellipse cx={r * 0.36} cy={r * 0.28} rx={r * 0.26} ry={r * 0.16} transform="rotate(15)" fill="#059669" opacity="0.55" />
            <path
              d={`M ${-r * 0.85} ${-r * 0.3} Q ${0} ${-r * 0.48} ${r * 0.85} ${-r * 0.2}`}
              fill="none"
              stroke="#CCFBF1"
              strokeWidth={r * 0.12}
              opacity="0.32"
            />
            <path
              d={`M ${-r * 0.78} ${r * 0.36} Q ${0} ${r * 0.18} ${r * 0.78} ${r * 0.4}`}
              fill="none"
              stroke="#99F6E4"
              strokeWidth={r * 0.1}
              opacity="0.26"
            />
          </g>
        );

      case 'mercury':
        return (
          <g className="pointer-events-none">
            <circle cx={-r * 0.38} cy={-r * 0.28} r={r * 0.19} fill="#475569" opacity="0.45" />
            <circle cx={-r * 0.4} cy={-r * 0.3} r={r * 0.15} fill="#94A3B8" opacity="0.28" />
            <circle cx={r * 0.32} cy={-r * 0.34} r={r * 0.13} fill="#334155" opacity="0.42" />
            <circle cx={r * 0.26} cy={r * 0.36} r={r * 0.24} fill="#334155" opacity="0.45" />
            <circle cx={-r * 0.22} cy={r * 0.42} r={r * 0.11} fill="#64748B" opacity="0.38" />
          </g>
        );

      case 'io':
        return (
          <g className="pointer-events-none">
            {/* Volcanic sulfur plains & dark calderas */}
            <circle cx={-r * 0.32} cy={-r * 0.24} r={r * 0.22} fill="#EA580C" opacity="0.4" />
            <circle cx={-r * 0.32} cy={-r * 0.24} r={r * 0.09} fill="#451A03" opacity="0.6" />
            <circle cx={r * 0.34} cy={r * 0.28} r={r * 0.18} fill="#D97706" opacity="0.45" />
            <circle cx={r * 0.34} cy={r * 0.28} r={r * 0.08} fill="#431407" opacity="0.58" />
            <ellipse cx={r * 0.12} cy={-r * 0.46} rx={r * 0.24} ry={r * 0.12} fill="#FEF9C3" opacity="0.34" />
          </g>
        );

      case 'cobalt':
        return (
          <g className="pointer-events-none" transform="rotate(-14)">
            <path
              d={`M ${-r} ${-r * 0.28} Q ${0} ${-r * 0.48} ${r} ${-r * 0.18}`}
              fill="none"
              stroke="#BFDBFE"
              strokeWidth={r * 0.16}
              opacity="0.34"
            />
            <path
              d={`M ${-r} ${r * 0.26} Q ${0} ${r * 0.08} ${r} ${r * 0.34}`}
              fill="none"
              stroke="#60A5FA"
              strokeWidth={r * 0.14}
              opacity="0.32"
            />
          </g>
        );

      case 'ceres':
        return (
          <g className="pointer-events-none">
            <circle cx={-r * 0.28} cy={-r * 0.22} r={r * 0.22} fill="#334155" opacity="0.44" />
            <circle cx={-r * 0.28} cy={-r * 0.22} r={r * 0.07} fill="#ECFDF5" opacity="0.72" />
            <circle cx={r * 0.34} cy={r * 0.32} r={r * 0.16} fill="#1E293B" opacity="0.45" />
            <circle cx={r * 0.24} cy={-r * 0.4} r={r * 0.1} fill="#94A3B8" opacity="0.36" />
          </g>
        );

      case 'callisto':
        return (
          <g className="pointer-events-none">
            <circle cx={-r * 0.32} cy={-r * 0.32} r={r * 0.14} fill="#FEF3C7" opacity="0.32" />
            <circle cx={r * 0.36} cy={-r * 0.16} r={r * 0.12} fill="#FDE68A" opacity="0.28" />
            <circle cx={-r * 0.18} cy={r * 0.38} r={r * 0.18} fill="#431407" opacity="0.42" />
            <circle cx={r * 0.26} cy={r * 0.34} r={r * 0.08} fill="#FEF3C7" opacity="0.38" />
          </g>
        );

      case 'triton':
        return (
          <g className="pointer-events-none">
            {/* Cantaloupe ice terrain & pale nitrogen frost cap */}
            <ellipse cx="0" cy={r * 0.56} rx={r * 0.72} ry={r * 0.34} fill="#FCE7F3" opacity="0.34" />
            <path
              d={`M ${-r * 0.72} ${-r * 0.22} Q ${0} ${-r * 0.42} ${r * 0.72} ${-r * 0.16}`}
              fill="none"
              stroke="#F9A8D4"
              strokeWidth={r * 0.12}
              opacity="0.35"
            />
          </g>
        );

      case 'gliese':
        return (
          <g className="pointer-events-none" transform="rotate(14)">
            <rect x={-r * 1.2} y={-r * 0.52} width={r * 2.4} height={r * 0.22} fill="#A7F3D0" opacity="0.26" />
            <rect x={-r * 1.2} y={-r * 0.06} width={r * 2.4} height={r * 0.22} fill="#065F46" opacity="0.36" />
            <rect x={-r * 1.2} y={r * 0.34} width={r * 2.4} height={r * 0.18} fill="#34D399" opacity="0.26" />
          </g>
        );

      case 'pluto':
        return (
          <g className="pointer-events-none">
            {/* Iconic pale heart-shaped Tombaugh Regio ice plain */}
            <path
              d={`M ${r * 0.14} ${r * 0.34}
                  C ${-r * 0.22} ${r * 0.18}, ${-r * 0.32} ${-r * 0.22}, ${-r * 0.04} ${-r * 0.26}
                  C ${r * 0.1} ${-r * 0.28}, ${r * 0.14} ${-r * 0.12}, ${r * 0.16} ${-r * 0.12}
                  C ${r * 0.22} ${-r * 0.26}, ${r * 0.46} ${-r * 0.22}, ${r * 0.44} ${r * 0.04}
                  C ${r * 0.42} ${r * 0.22}, ${r * 0.26} ${r * 0.3}, ${r * 0.14} ${r * 0.34} Z`}
              fill="#FEF3C7"
              opacity="0.52"
            />
            <ellipse cx={-r * 0.42} cy={r * 0.26} rx={r * 0.28} ry={r * 0.16} fill="#5C2D16" opacity="0.45" />
          </g>
        );

      case 'neptune':
        return (
          <g className="pointer-events-none" transform="rotate(12)">
            <rect x={-r * 1.2} y={-r * 0.58} width={r * 2.4} height={r * 0.18} fill="#7DD3FC" opacity="0.26" />
            <rect x={-r * 1.2} y={-r * 0.14} width={r * 2.4} height={r * 0.22} fill="#1E3A8A" opacity="0.4" />
            <rect x={-r * 1.2} y={r * 0.28} width={r * 2.4} height={r * 0.16} fill="#38BDF8" opacity="0.24" />
            {/* Great Dark Spot */}
            <ellipse cx={-r * 0.28} cy={r * 0.18} rx={r * 0.22} ry={r * 0.12} fill="#0F172A" opacity="0.45" />
            <path
              d={`M ${-r * 0.46} ${r * 0.06} Q ${-r * 0.2} ${0} ${r * 0.15} ${r * 0.08}`}
              fill="none"
              stroke="#E0F2FE"
              strokeWidth={r * 0.06}
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        );

      case 'nebula':
        return (
          <g className="pointer-events-none">
            {/* Swirling plasma / aurora ribbons */}
            <path
              d={`M ${-r * 0.82} ${-r * 0.32} Q ${0} ${-r * 0.62} ${r * 0.82} ${-r * 0.14}`}
              fill="none"
              stroke="#F0ABFC"
              strokeWidth={r * 0.15}
              opacity="0.36"
            />
            <path
              d={`M ${-r * 0.85} ${r * 0.28} Q ${-r * 0.1} ${r * 0.56} ${r * 0.82} ${r * 0.16}`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={r * 0.13}
              opacity="0.3"
            />
            <circle cx={-r * 0.3} cy={-r * 0.32} r={r * 0.28} fill="#E879F9" opacity="0.22" />
          </g>
        );

      case 'uranus':
        return (
          <g className="pointer-events-none" transform="rotate(58)">
            <rect x={-r * 1.2} y={-r * 0.52} width={r * 2.4} height={r * 0.22} fill="#CFFAFE" opacity="0.28" />
            <rect x={-r * 1.2} y={0} width={r * 2.4} height={r * 0.22} fill="#0E7490" opacity="0.26" />
            <rect x={-r * 1.2} y={r * 0.42} width={r * 2.4} height={r * 0.18} fill="#A5F3FC" opacity="0.24" />
          </g>
        );

      case 'titan':
        return (
          <g className="pointer-events-none" transform="rotate(-12)">
            <rect x={-r * 1.2} y={-r * 0.58} width={r * 2.4} height={r * 0.24} fill="#FDE68A" opacity="0.24" />
            <rect x={-r * 1.2} y={-r * 0.08} width={r * 2.4} height={r * 0.24} fill="#9A3412" opacity="0.34" />
            <rect x={-r * 1.2} y={r * 0.34} width={r * 2.4} height={r * 0.2} fill="#FB923C" opacity="0.24" />
            <ellipse cx="0" cy={-r * 0.86} rx={r * 0.42} ry={r * 0.14} fill="#38BDF8" opacity="0.26" />
          </g>
        );

      case 'europa':
        return (
          <g className="pointer-events-none">
            {/* Glacial icy surface fractures (lineae) */}
            <path
              d={`M ${-r * 0.85} ${-r * 0.36} Q ${0} ${-r * 0.1} ${r * 0.88} ${-r * 0.44}`}
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="1.8"
              opacity="0.58"
            />
            <path
              d={`M ${-r * 0.76} ${r * 0.42} Q ${r * 0.1} ${r * 0.12} ${r * 0.82} ${r * 0.28}`}
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.6"
              opacity="0.52"
            />
            <path
              d={`M ${-r * 0.38} ${-r * 0.85} Q ${-r * 0.1} ${0} ${r * 0.36} ${r * 0.85}`}
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="1.4"
              opacity="0.46"
            />
          </g>
        );
    }
  };

  return (
    <g>
      {/* 1. Outer Atmospheric Corona Halo (non-interactive) */}
      <circle
        r={r * (isEarth ? 1.88 : 1.56)}
        fill={isEarth ? 'url(#earth-atmo-halo)' : `url(#planet-corona-${nodeId})`}
        opacity={isDark ? 1 : 0.42}
        className={`pointer-events-none ${isEarth && !reducedMotion ? 'animate-celestial-breathe' : ''}`}
      />

      {/* 2. Back Half of Planetary Ring (drawn BEHIND the planet sphere) */}
      {hasRing && (
        <g className="pointer-events-none" transform={`rotate(${ringTilt})`}>
          <path
            d={`M ${-ringRx} 0 A ${ringRx} ${ringRy} 0 0 1 ${ringRx} 0`}
            fill="none"
            stroke={spec.ringColor}
            strokeWidth={spec.archetype === 'saturn' ? 6.5 : 3.2}
            strokeOpacity={isDark ? 0.42 : 0.48}
          />
          {spec.ringSecondary && (
            <path
              d={`M ${-(ringRx * 0.85)} 0 A ${ringRx * 0.85} ${ringRy * 0.85} 0 0 1 ${ringRx * 0.85} 0`}
              fill="none"
              stroke={spec.ringSecondary}
              strokeWidth={spec.archetype === 'saturn' ? 2.5 : 1.4}
              strokeOpacity={isDark ? 0.35 : 0.38}
            />
          )}
        </g>
      )}

      {/* 3. Earth Orbiting Moon (behind/around Earth) */}
      {isEarth && (
        <g className={`pointer-events-none ${!reducedMotion ? 'animate-moon-orbit' : ''}`}>
          <circle
            cx={0}
            cy={0}
            r={r + 22}
            fill="none"
            stroke="#93C5FD"
            strokeOpacity={isDark ? 0.22 : 0.32}
            strokeWidth="0.9"
            strokeDasharray="2 6"
          />
          <g transform={`translate(${r + 22}, 0)`}>
            <circle r="7.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.7" />
            <circle cx="-2" cy="-1.5" r="2" fill="#94A3B8" opacity="0.7" />
            <circle cx="2.2" cy="2" r="1.4" fill="#64748B" opacity="0.65" />
            <circle r="7.5" fill="url(#planet-terminator)" opacity="0.65" />
          </g>
        </g>
      )}

      {/* 4. Clipped Spherical Planetary Globe (Interactive hit area) */}
      <g clipPath={`url(#planet-clip-${nodeId})`}>
        {/* Base 3D sphere gradient */}
        <circle r={r} fill={`url(#planet-body-${nodeId})`} />

        {/* Planet-specific surface art (continents, bands, craters, ice, aurora) */}
        {renderSurfaceDetails()}

        {/* 3D Spherical Terminator Shadow */}
        <circle r={r} fill="url(#planet-terminator)" className="pointer-events-none" />

        {/* Subtle centered scrim to guarantee high-contrast text legibility */}
        <circle r={r * 0.88} fill="url(#planet-text-scrim)" className="pointer-events-none" />

        {/* Atmospheric inner sunlit Fresnel rim */}
        <circle
          r={r - 1.2}
          fill="none"
          stroke={spec.rimStroke}
          strokeWidth={isEarth ? 2.6 : 1.5}
          strokeOpacity={isEarth ? 0.65 : 0.38}
          className="pointer-events-none"
        />
      </g>

      {/* 5. Outer Planet Silhouette Rim */}
      <circle
        r={r}
        fill="none"
        stroke={isSelected ? '#F5B82E' : spec.rimStroke}
        strokeWidth={isSelected ? 2.6 : isEarth ? 1.8 : 1.15}
        strokeOpacity={isSelected ? 0.95 : isDark ? 0.55 : 0.72}
        filter={isDark && (isEarth || isSelected) ? 'url(#star-glow)' : undefined}
        className="pointer-events-none"
      />

      {/* 6. Front Half of Planetary Ring (drawn IN FRONT of the planet sphere for true 3D occlusion!) */}
      {hasRing && (
        <g className="pointer-events-none" transform={`rotate(${ringTilt})`}>
          <path
            d={`M ${-ringRx} 0 A ${ringRx} ${ringRy} 0 0 0 ${ringRx} 0`}
            fill="none"
            stroke={spec.ringColor}
            strokeWidth={spec.archetype === 'saturn' ? 6.5 : 3.2}
            strokeOpacity={isDark ? 0.68 : 0.65}
          />
          {spec.ringSecondary && (
            <path
              d={`M ${-(ringRx * 0.85)} 0 A ${ringRx * 0.85} ${ringRy * 0.85} 0 0 0 ${ringRx * 0.85} 0`}
              fill="none"
              stroke={spec.ringSecondary}
              strokeWidth={spec.archetype === 'saturn' ? 2.5 : 1.4}
              strokeOpacity={isDark ? 0.52 : 0.5}
            />
          )}
        </g>
      )}

      {/* 7. Active / Hover Target Reticle Orbit */}
      {(isSelected || isHovered) && (
        <circle
          r={r + (isEarth ? 11 : 9)}
          fill="none"
          strokeWidth={isSelected ? 2.2 : 1.4}
          strokeDasharray={isSelected ? undefined : '5 4'}
          className="pointer-events-none stroke-[#B45309] dark:stroke-[#F5B82E]"
        />
      )}
    </g>
  );
}
