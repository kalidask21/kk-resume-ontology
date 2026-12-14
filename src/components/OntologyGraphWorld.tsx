import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  List,
  Minus,
  Network,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ONTOLOGY_EDGES,
  ONTOLOGY_NODES,
  ONTOLOGY_TYPE_META,
  OntologyNode,
} from '../data/ontologyGraph';
import { PortfolioProfile } from '../data/portfolioData';
import { MilkyWayBackdrop } from './MilkyWayBackdrop';
import { getPlanetSpec, PlanetNodeArt, PlanetSvgDefs } from './PlanetNodeArt';

interface OntologyGraphWorldProps {
  profile: PortfolioProfile;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  onDownloadCard: () => void;
}

const VIEW_WIDTH = 1520;
const VIEW_HEIGHT = 900;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.2;

export function OntologyGraphWorld({
  profile,
  theme,
  reducedMotion,
  onDownloadCard,
}: OntologyGraphWorldProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [pointerParallax, setPointerParallax] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');
  const [emailCopied, setEmailCopied] = useState(false);

  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() => {
    const map: Record<string, { x: number; y: number }> = {};
    ONTOLOGY_NODES.forEach((n) => {
      map[n.id] = { x: n.x, y: n.y };
    });
    return map;
  });

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{
    kind: 'node' | 'pan' | null;
    nodeId?: string;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    kind: null,
    startClientX: 0,
    startClientY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  const viewStateRef = useRef({ zoom: 1, pan: { x: 0, y: 0 } });
  viewStateRef.current = { zoom, pan };

  useEffect(() => {
    if (viewMode !== 'graph') return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const { zoom: curZoom, pan: curPan } = viewStateRef.current;

      // Normalize wheel delta across mouse wheel and trackpad
      const normalizedDelta =
        e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * 180 : e.deltaY;
      const zoomFactor = Math.exp(-normalizedDelta * 0.0016);
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number((curZoom * zoomFactor).toFixed(4)))
      );
      if (nextZoom === curZoom) return;

      // Compute SVG coordinates under the mouse pointer (accounting for meet aspect-ratio letterbox)
      const curVbW = VIEW_WIDTH / curZoom;
      const curVbH = VIEW_HEIGHT / curZoom;
      const curVbX = (VIEW_WIDTH - curVbW) / 2 - curPan.x;
      const curVbY = (VIEW_HEIGHT - curVbH) / 2 - curPan.y;

      const scale = Math.min(rect.width / curVbW, rect.height / curVbH);
      const renderedW = curVbW * scale;
      const renderedH = curVbH * scale;
      const offsetX = (rect.width - renderedW) / 2;
      const offsetY = (rect.height - renderedH) / 2;

      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left - offsetX) / renderedW));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top - offsetY) / renderedH));

      const worldX = curVbX + relX * curVbW;
      const worldY = curVbY + relY * curVbH;

      const nextVbW = VIEW_WIDTH / nextZoom;
      const nextVbH = VIEW_HEIGHT / nextZoom;
      const nextVbX = worldX - relX * nextVbW;
      const nextVbY = worldY - relY * nextVbH;

      const rawPanX = (VIEW_WIDTH - nextVbW) / 2 - nextVbX;
      const rawPanY = (VIEW_HEIGHT - nextVbH) / 2 - nextVbY;

      const maxPanX = 480;
      const maxPanY = 320;
      const nextPan = {
        x: Math.max(-maxPanX, Math.min(maxPanX, rawPanX)),
        y: Math.max(-maxPanY, Math.min(maxPanY, rawPanY)),
      };

      viewStateRef.current = { zoom: nextZoom, pan: nextPan };
      setZoom(nextZoom);
      setPan(nextPan);
    };

    svgEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => svgEl.removeEventListener('wheel', handleWheel);
  }, [viewMode]);

  useEffect(() => {
    if (!selectedNodeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedNodeId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNodeId]);

  const selectedNode = useMemo(
    () => (selectedNodeId ? ONTOLOGY_NODES.find((n) => n.id === selectedNodeId) ?? null : null),
    [selectedNodeId]
  );

  const focusId = hoveredNodeId ?? selectedNodeId ?? 'kalidas';

  const connectedEdgeIds = useMemo(() => {
    const set = new Set<string>();
    ONTOLOGY_EDGES.forEach((edge) => {
      if (edge.source === focusId || edge.target === focusId) {
        set.add(edge.id);
      }
    });
    return set;
  }, [focusId]);

  const neighborNodeIds = useMemo(() => {
    const set = new Set<string>([focusId]);
    ONTOLOGY_EDGES.forEach((edge) => {
      if (edge.source === focusId) set.add(edge.target);
      if (edge.target === focusId) set.add(edge.source);
    });
    return set;
  }, [focusId]);

  const connectedRelations = useMemo(() => {
    if (!selectedNode) return [];
    const outgoing = ONTOLOGY_EDGES.filter((e) => e.source === selectedNode.id)
      .map((edge) => {
        const target = ONTOLOGY_NODES.find((n) => n.id === edge.target);
        return target
          ? { id: edge.id, direction: 'out' as const, predicate: edge.predicate, node: target }
          : null;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    const incoming = ONTOLOGY_EDGES.filter((e) => e.target === selectedNode.id)
      .map((edge) => {
        const source = ONTOLOGY_NODES.find((n) => n.id === edge.source);
        return source
          ? { id: edge.id, direction: 'in' as const, predicate: edge.predicate, node: source }
          : null;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    return [...outgoing, ...incoming];
  }, [selectedNode]);

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedNodeId(null);
    const resetPos: Record<string, { x: number; y: number }> = {};
    ONTOLOGY_NODES.forEach((n) => {
      resetPos[n.id] = { x: n.x, y: n.y };
    });
    setPositions(resetPos);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const clientToSvgDelta = (dx: number, dy: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: dx, y: dy };
    return {
      x: (dx * (VIEW_WIDTH / rect.width)) / zoom,
      y: (dy * (VIEW_HEIGHT / rect.height)) / zoom,
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as Element).closest('[data-node-id]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      kind: 'pan',
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
    };
  };

  const handleNodePointerDown = (e: React.PointerEvent<SVGGElement>, nodeId: string) => {
    e.stopPropagation();
    svgRef.current?.setPointerCapture(e.pointerId);
    const pos = positions[nodeId] ?? { x: 815, y: 460 };
    setDraggingNodeId(nodeId);
    dragRef.current = {
      kind: 'node',
      nodeId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    // Subtle space parallax from cursor position when not dragging
    if (!reducedMotion && !dragRef.current.kind) {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setPointerParallax({ x: -nx * 24, y: -ny * 18 });
      }
    }

    const drag = dragRef.current;
    if (!drag.kind) return;
    const rawDx = e.clientX - drag.startClientX;
    const rawDy = e.clientY - drag.startClientY;
    if (Math.hypot(rawDx, rawDy) > 6) drag.moved = true;
    const delta = clientToSvgDelta(rawDx, rawDy);

    if (drag.kind === 'pan') {
      setPan({
        x: Math.max(-480, Math.min(480, drag.originX + delta.x)),
        y: Math.max(-320, Math.min(320, drag.originY + delta.y)),
      });
    } else if (drag.kind === 'node' && drag.nodeId) {
      setPositions((prev) => ({
        ...prev,
        [drag.nodeId!]: {
          x: Math.max(88, Math.min(VIEW_WIDTH - 88, drag.originX + delta.x)),
          y: Math.max(88, Math.min(VIEW_HEIGHT - 88, drag.originY + delta.y)),
        },
      }));
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    setDraggingNodeId(null);
    if (drag.kind === 'node' && drag.nodeId && !drag.moved) {
      setSelectedNodeId((prev) => (prev === drag.nodeId ? null : drag.nodeId!));
    } else if (drag.kind === 'pan' && !drag.moved && selectedNodeId) {
      setSelectedNodeId(null);
    }
    dragRef.current = {
      kind: null,
      startClientX: 0,
      startClientY: 0,
      originX: 0,
      originY: 0,
      moved: false,
    };
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const getNodeOpacity = (node: OntologyNode): number => {
    if (!selectedNodeId && !hoveredNodeId) return 1;
    if (neighborNodeIds.has(node.id)) return 1;
    return 0.3;
  };

  const rootPos = positions['kalidas'] ?? { x: 815, y: 460 };

  const vbWidth = VIEW_WIDTH / zoom;
  const vbHeight = VIEW_HEIGHT / zoom;
  const vbX = (VIEW_WIDTH - vbWidth) / 2 - pan.x;
  const vbY = (VIEW_HEIGHT - vbHeight) / 2 - pan.y;

  const selectedMeta = selectedNode ? ONTOLOGY_TYPE_META[selectedNode.type] : null;
  const isDark = theme === 'dark';

  return (
    <main
      id="main-content"
      className="relative flex flex-1 w-full overflow-hidden"
    >
      {/* Living Milky Way Starfield & Galactic Nebula Canvas */}
      <MilkyWayBackdrop
        theme={theme}
        reducedMotion={reducedMotion}
        parallaxOffset={{
          x: pointerParallax.x + pan.x * 0.14,
          y: pointerParallax.y + pan.y * 0.14,
        }}
      />

      {/* Full-Screen Celestial Graph Stage */}
      <section
        aria-label="Full-screen Milky Way Ontology Graph"
        className="relative z-10 flex h-full w-full flex-1 flex-col overflow-hidden"
      >
        {viewMode === 'graph' ? (
          <svg
            ref={svgRef}
            viewBox={`${vbX} ${vbY} ${vbWidth} ${vbHeight}`}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            onPointerCancel={handleCanvasPointerUp}
            className="h-full w-full flex-1 cursor-grab touch-none select-none active:cursor-grabbing"
            role="img"
            aria-label="Interactive Milky Way ontology graph connecting Kalidas Kanniappan's Intro, Experience, Roles and Responsibilities, and Skills"
          >
            <defs>
              {/* Soft starlight bloom filter */}
              <filter id="star-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="pulse-glow" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Procedural 3D Planetary Gradients, Clip Paths & Terminator Shadows */}
              <PlanetSvgDefs nodes={ONTOLOGY_NODES} />

              <marker
                id="cosmos-arrow-active"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-[#B45309] dark:fill-[#F5B82E]" />
              </marker>
              <marker
                id="cosmos-arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400/55 dark:fill-sky-200/25" />
              </marker>
            </defs>

            {/* Concentric Astronomical Orbital Rings Centered on Earth */}
            <g className="pointer-events-none" transform={`translate(${rootPos.x}, ${rootPos.y})`}>
              <circle
                r={175}
                fill="none"
                strokeWidth="0.9"
                strokeDasharray="3 10"
                className="animate-orbit-slow stroke-slate-400/35 dark:stroke-[#F5B82E]/20"
              />
              <circle
                r={310}
                fill="none"
                strokeWidth="0.85"
                strokeDasharray="2 14"
                className="animate-orbit-reverse stroke-slate-400/30 dark:stroke-sky-300/14"
              />
              <circle
                r={525}
                fill="none"
                strokeWidth="0.75"
                strokeDasharray="1 18"
                className="animate-orbit-slow stroke-slate-400/25 dark:stroke-white/10"
              />
              <circle
                r={695}
                fill="none"
                strokeWidth="0.7"
                strokeDasharray="1 22"
                className="animate-orbit-reverse stroke-slate-400/20 dark:stroke-white/8"
              />
            </g>

            {/* Constellation Filament Edges + Traveling Starlight Pulses */}
            <g>
              {ONTOLOGY_EDGES.map((edge, edgeIdx) => {
                const sNode = ONTOLOGY_NODES.find((n) => n.id === edge.source);
                const tNode = ONTOLOGY_NODES.find((n) => n.id === edge.target);
                if (!sNode || !tNode) return null;

                const p1 = positions[edge.source] ?? { x: sNode.x, y: sNode.y };
                const p2 = positions[edge.target] ?? { x: tNode.x, y: tNode.y };

                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const dist = Math.hypot(dx, dy) || 1;
                const ux = dx / dist;
                const uy = dy / dist;

                const startX = p1.x + ux * (sNode.radius + 7);
                const startY = p1.y + uy * (sNode.radius + 7);
                const endX = p2.x - ux * (tNode.radius + 12);
                const endY = p2.y - uy * (tNode.radius + 12);

                const midX = (startX + endX) / 2 - uy * 20;
                const midY = (startY + endY) / 2 + ux * 20;
                const pathD = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;

                const isConnected = connectedEdgeIds.has(edge.id);
                const isRootEdge = edge.source === 'kalidas';
                const showLabel =
                  isConnected &&
                  (Boolean(selectedNodeId) || Boolean(hoveredNodeId) || isRootEdge);
                const showPulse = !reducedMotion && (isConnected || isRootEdge);

                const opacity =
                  !selectedNodeId && !hoveredNodeId
                    ? isRootEdge
                      ? 0.88
                      : 0.42
                    : isConnected
                      ? 0.96
                      : 0.14;

                return (
                  <g
                    key={edge.id}
                    style={{
                      opacity,
                      transition: reducedMotion ? 'none' : 'opacity 200ms ease',
                    }}
                  >
                    {/* Soft glowing filament halo on active links */}
                    {isConnected && isDark && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#F5B82E"
                        strokeOpacity="0.22"
                        strokeWidth="5"
                      />
                    )}

                    <path
                      id={`edge-path-${edge.id}`}
                      d={pathD}
                      fill="none"
                      strokeWidth={isConnected ? 1.85 : 1.15}
                      markerEnd={
                        isConnected ? 'url(#cosmos-arrow-active)' : 'url(#cosmos-arrow-muted)'
                      }
                      className={
                        isConnected
                          ? 'stroke-[#B45309] dark:stroke-[#F5B82E]'
                          : 'stroke-slate-400/70 dark:stroke-sky-200/32'
                      }
                    />

                    {/* Traveling luminous starlight photon along directed edge */}
                    {showPulse && (
                      <circle
                        r={isConnected ? 3.2 : 2.3}
                        filter={isDark ? 'url(#pulse-glow)' : undefined}
                        className="fill-[#B45309] dark:fill-[#FFF2C2]"
                      >
                        <animateMotion
                          dur={`${3.1 + (edgeIdx % 4) * 0.55}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    )}

                    {/* Clean Predicate Label */}
                    {showLabel && (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <rect
                          x={-(edge.predicate.length * 3.45 + 9)}
                          y={-10}
                          width={edge.predicate.length * 6.9 + 18}
                          height={20}
                          rx={6}
                          className="fill-white/92 stroke-slate-300 dark:fill-[#090D1A]/90 dark:stroke-[#F5B82E]/35"
                          strokeWidth="0.9"
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-slate-800 font-mono text-[9.5px] font-medium dark:fill-[#F9D67A]"
                        >
                          {edge.predicate}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Sculpted 3D Planet Nodes (Earth at Center Root) */}
            <g>
              {ONTOLOGY_NODES.map((node, idx) => {
                const pos = positions[node.id] ?? { x: node.x, y: node.y };
                const isSelected = node.id === selectedNodeId;
                const isHovered = node.id === hoveredNodeId;
                const isDragging = node.id === draggingNodeId;
                const opacity = getNodeOpacity(node);
                const isRoot = node.type === 'Intro';
                const planetSpec = getPlanetSpec(node.id);

                return (
                  <g
                    key={node.id}
                    data-node-id={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    style={{
                      opacity,
                      transition: reducedMotion ? 'none' : 'opacity 200ms ease',
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${node.label} (${planetSpec.planetName}), ${ONTOLOGY_TYPE_META[node.type].label}. Click to open details`}
                    aria-expanded={isSelected}
                    onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Gentle zero-gravity drift wrapper (paused while dragging or in reducedMotion) */}
                    <g
                      className={!reducedMotion && !isDragging ? 'animate-star-drift' : undefined}
                      style={
                        !reducedMotion && !isDragging
                          ? { animationDelay: `${(idx % 6) * 0.7}s` }
                          : undefined
                      }
                    >
                      {/* Smooth hover/selection scale container */}
                      <g
                        style={{
                          transform: isSelected || isHovered ? 'scale(1.07)' : 'scale(1)',
                          transition: reducedMotion
                            ? 'none'
                            : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <PlanetNodeArt
                          nodeId={node.id}
                          radius={node.radius}
                          isDark={isDark}
                          isSelected={isSelected}
                          isHovered={isHovered}
                          reducedMotion={reducedMotion}
                        />

                        {/* Explicit full-sphere hit target so clicks anywhere on the planet always register */}
                        <circle
                          r={node.radius}
                          fill="transparent"
                          className="cursor-pointer"
                        />

                        {/* Light, crisp 2-line Node Typography sized to fit cleanly inside each planet */}
                        <text
                          y={-5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          style={{
                            textShadow: '0 1px 4px rgba(2, 6, 20, 0.92), 0 0 10px rgba(2, 6, 20, 0.7)',
                          }}
                          className={`pointer-events-none font-sans font-light tracking-[0.015em] fill-white ${
                            isRoot
                              ? 'text-[14.5px]'
                              : node.radius <= 42
                                ? 'text-[10.5px]'
                                : 'text-[12px]'
                          }`}
                        >
                          {node.circleTitle}
                        </text>

                        <text
                          y={node.radius <= 42 ? 9.5 : 11}
                          textAnchor="middle"
                          dominantBaseline="central"
                          style={{
                            textShadow: '0 1px 3px rgba(2, 6, 20, 0.9)',
                          }}
                          className={`pointer-events-none font-mono font-light tracking-[0.02em] ${
                            isRoot
                              ? 'text-[9.5px] fill-[#E0F2FE]'
                              : node.radius <= 42
                                ? 'text-[7.5px] fill-white/85'
                                : 'text-[8.5px] fill-white/85'
                          }`}
                        >
                          {node.circleSub}
                        </text>
                      </g>
                    </g>

                    <title>
                      {node.label} ({planetSpec.planetName}) — {node.subtitle}
                    </title>
                  </g>
                );
              })}
            </g>
          </svg>
        ) : (
          /* Full-Screen Accessible List View */
          <div className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-6 py-8 pb-24">
            <div className="rounded-2xl border border-slate-200 bg-white/88 p-6 backdrop-blur-xl dark:border-white/12 dark:bg-[#0A0F1D]/85">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Accessible Ontology Directory · Select any star node to inspect details
              </p>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
                {ONTOLOGY_NODES.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  const meta = ONTOLOGY_TYPE_META[node.type];
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-expanded={isSelected}
                      className={`flex min-h-[60px] w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:focus-visible:ring-[#F5B82E] ${
                        isSelected
                          ? 'bg-slate-100 dark:bg-white/[0.08]'
                          : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">
                          {node.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {meta.label} · {node.timeframe}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-500 dark:text-slate-300" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Quiet Floating Space-Glass Legend & Controls */}
        <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex flex-wrap items-center justify-between gap-3">
          <div className="pointer-events-auto hidden items-center gap-4 rounded-xl border border-slate-300/70 bg-white/82 px-4 py-2 text-xs backdrop-blur-xl md:flex dark:border-white/12 dark:bg-[#090D1A]/78">
            {(['Intro', 'Experience', 'Responsibility', 'Skill'] as const).map((type) => (
              <span
                key={type}
                className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200"
              >
                <span
                  className={`h-2 w-2 rounded-full ${ONTOLOGY_TYPE_META[type].dotClass}`}
                  aria-hidden="true"
                />
                {ONTOLOGY_TYPE_META[type].label}
              </span>
            ))}
            <span className="border-l border-slate-300 pl-3 font-mono text-[11px] text-slate-600 dark:border-white/15 dark:text-slate-300/80">
              Scroll to zoom · Click any star
            </span>
          </div>

          <div className="pointer-events-auto ml-auto flex items-center gap-1.5 rounded-xl border border-slate-300/70 bg-white/82 p-1 backdrop-blur-xl dark:border-white/12 dark:bg-[#090D1A]/78">
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'graph' ? 'list' : 'graph'))}
              aria-label={viewMode === 'graph' ? 'Switch to accessible list view' : 'Switch to graph view'}
              className="flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-200/70 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:text-slate-100 dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
            >
              {viewMode === 'graph' ? (
                <>
                  <List className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">List</span>
                </>
              ) : (
                <>
                  <Network className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Graph</span>
                </>
              )}
            </button>

            {viewMode === 'graph' && (
              <>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - 0.18).toFixed(2))))}
                  aria-label="Zoom out"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-200/70 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:text-slate-100 dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + 0.18).toFixed(2))))}
                  aria-label="Zoom in"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-200/70 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:text-slate-100 dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset galaxy view"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-200/70 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:text-slate-100 dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Click-Triggered Cosmic Glass Side Popover Panel */}
      <AnimatePresence>
        {selectedNode && selectedMeta && (
          <motion.aside
            key="ontology-popover"
            initial={reducedMotion ? false : { opacity: 0, x: 28, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: 24, scale: 0.985 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
            }
            role="dialog"
            aria-label={`${selectedNode.label} details`}
            aria-live="polite"
            className="fixed inset-x-3 top-20 bottom-3 z-30 flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-300/80 bg-white/92 shadow-2xl backdrop-blur-2xl sm:inset-x-auto sm:right-5 sm:top-20 sm:bottom-5 sm:w-[420px] dark:border-white/14 dark:bg-[#0A0F1D]/90"
          >
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${selectedMeta.textAccentClass}`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${selectedMeta.dotClass}`}
                      aria-hidden="true"
                    />
                    {selectedMeta.label}
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-white/25">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {selectedNode.timeframe}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  aria-label="Close detail panel"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/14 dark:text-slate-200 dark:hover:bg-white/[0.1] dark:hover:text-white dark:focus-visible:ring-[#F5B82E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {selectedNode.label}
              </h1>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {selectedNode.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {selectedNode.summary}
              </p>

              <div className="mt-5 border-t border-slate-200 pt-5 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {selectedNode.sectionLabel}
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  {selectedNode.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309] dark:bg-[#F5B82E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Skills & Focus
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedNode.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Connected Stars
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                  {connectedRelations.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedNodeId(rel.node.id)}
                      className="group flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-left transition-colors hover:border-[#B45309]/50 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#F5B82E]/50 dark:focus-visible:ring-[#F5B82E]"
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] text-[#B45309] dark:text-[#F5B82E]">
                          {rel.direction === 'out' ? `${rel.predicate} →` : `← ${rel.predicate}`}
                        </span>
                        <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                          {rel.node.label}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#B45309] dark:text-slate-300 dark:group-hover:text-[#F5B82E]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-slate-50/80 px-6 py-3.5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2.5 min-w-0">
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate font-mono text-xs text-slate-700 transition-colors hover:text-[#B45309] dark:text-slate-200 dark:hover:text-[#F5B82E]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] transition-colors hover:border-[#B45309]/50 hover:text-[#B45309] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/12 dark:hover:border-[#F5B82E]/50 dark:hover:text-[#F5B82E] dark:focus-visible:ring-[#F5B82E]"
                  >
                    {emailCopied ? (
                      <Check className="h-3 w-3 text-[#B45309] dark:text-[#F5B82E]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {emailCopied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onDownloadCard}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 font-semibold text-[#B45309] hover:underline focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap dark:text-[#F5B82E] dark:focus-visible:ring-[#F5B82E]"
                >
                  <Download className="h-3.5 w-3.5" />
                  PNG Card
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </main>
  );
}
