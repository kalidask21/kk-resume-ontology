import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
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
  MOBILE_CLUSTER_CAMERAS,
  MOBILE_NODE_LAYOUT,
  MobileClusterId,
  ONTOLOGY_EDGES,
  ONTOLOGY_NODES,
  ONTOLOGY_TYPE_META,
  OntologyNode,
  PORTRAIT_VIEW_HEIGHT,
  PORTRAIT_VIEW_WIDTH,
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

const DESKTOP_VIEW_WIDTH = 1520;
const DESKTOP_VIEW_HEIGHT = 900;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.4;

function buildPositions(isMobile: boolean): Record<string, { x: number; y: number }> {
  const map: Record<string, { x: number; y: number }> = {};
  ONTOLOGY_NODES.forEach((n) => {
    const mobile = MOBILE_NODE_LAYOUT[n.id];
    map[n.id] = isMobile && mobile ? { x: mobile.x, y: mobile.y } : { x: n.x, y: n.y };
  });
  return map;
}

function getInitialCamera(isMobile: boolean): { zoom: number; pan: { x: number; y: number } } {
  if (!isMobile) {
    return { zoom: 1, pan: { x: 0, y: 0 } };
  }
  const earthCam = MOBILE_CLUSTER_CAMERAS.earth;
  return {
    zoom: earthCam.zoom,
    pan: {
      x: PORTRAIT_VIEW_WIDTH / 2 - earthCam.x,
      y: PORTRAIT_VIEW_HEIGHT / 2 - earthCam.y,
    },
  };
}

export function OntologyGraphWorld({
  profile,
  theme,
  reducedMotion,
  onDownloadCard,
}: OntologyGraphWorldProps) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  const viewWidth = isMobile ? PORTRAIT_VIEW_WIDTH : DESKTOP_VIEW_WIDTH;
  const viewHeight = isMobile ? PORTRAIT_VIEW_HEIGHT : DESKTOP_VIEW_HEIGHT;
  const maxPanX = isMobile ? 340 : 480;
  const maxPanY = isMobile ? 680 : 320;

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [activeCluster, setActiveCluster] = useState<MobileClusterId>('earth');
  const [sheetExpanded, setSheetExpanded] = useState(false);

  const initialCam = useMemo(() => getInitialCamera(isMobile), [isMobile]);
  const [zoom, setZoom] = useState(initialCam.zoom);
  const [pan, setPan] = useState(initialCam.pan);
  const [pointerParallax, setPointerParallax] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');
  const [emailCopied, setEmailCopied] = useState(false);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    buildPositions(isMobile)
  );

  const svgRef = useRef<SVGSVGElement | null>(null);
  const cameraAnimRef = useRef<number | null>(null);
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    startPan: { x: number; y: number };
    startMidClientX: number;
    startMidClientY: number;
  } | null>(null);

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

  const viewStateRef = useRef({ zoom, pan, viewWidth, viewHeight, maxPanX, maxPanY });
  viewStateRef.current = { zoom, pan, viewWidth, viewHeight, maxPanX, maxPanY };

  // Listen for viewport breakpoint transitions (portrait mobile <-> landscape desktop)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => {
      const mobile = e.matches;
      setIsMobile(mobile);
      setPositions(buildPositions(mobile));
      const cam = getInitialCamera(mobile);
      setZoom(cam.zoom);
      setPan(cam.pan);
      setActiveCluster('earth');
      setSheetExpanded(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const cancelCameraAnimation = useCallback(() => {
    if (cameraAnimRef.current !== null) {
      window.cancelAnimationFrame(cameraAnimRef.current);
      cameraAnimRef.current = null;
    }
  }, []);

  const animateCameraTo = useCallback(
    (targetPan: { x: number; y: number }, targetZoom: number) => {
      cancelCameraAnimation();
      const { maxPanX: mx, maxPanY: my } = viewStateRef.current;
      const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom));
      const clampedPan = {
        x: Math.max(-mx, Math.min(mx, targetPan.x)),
        y: Math.max(-my, Math.min(my, targetPan.y)),
      };

      if (reducedMotion) {
        setZoom(clampedZoom);
        setPan(clampedPan);
        return;
      }

      const startZoom = viewStateRef.current.zoom;
      const startPan = { ...viewStateRef.current.pan };
      const startTime = performance.now();
      const duration = 320;

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        const nextZoom = startZoom + (clampedZoom - startZoom) * eased;
        const nextPan = {
          x: startPan.x + (clampedPan.x - startPan.x) * eased,
          y: startPan.y + (clampedPan.y - startPan.y) * eased,
        };
        setZoom(nextZoom);
        setPan(nextPan);
        if (t < 1) {
          cameraAnimRef.current = window.requestAnimationFrame(step);
        } else {
          cameraAnimRef.current = null;
        }
      };

      cameraAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelCameraAnimation, reducedMotion]
  );

  useEffect(() => () => cancelCameraAnimation(), [cancelCameraAnimation]);

  // Helper: fly mobile camera so selected planet sits cleanly in upper visible sky above bottom sheet
  const focusNodeOnMobile = useCallback(
    (nodeId: string) => {
      if (!isMobile) return;
      const pos = positions[nodeId] ?? MOBILE_NODE_LAYOUT[nodeId] ?? { x: 310, y: 560 };
      const targetZoom = nodeId === 'kalidas' ? 1.35 : 1.45;
      const vbH = PORTRAIT_VIEW_HEIGHT / targetZoom;
      // Place planet at ~27% from top of viewport so it floats cleanly above the 56% bottom sheet
      const targetPan = {
        x: PORTRAIT_VIEW_WIDTH / 2 - pos.x,
        y: PORTRAIT_VIEW_HEIGHT / 2 - pos.y - 0.22 * vbH,
      };
      animateCameraTo(targetPan, targetZoom);
    },
    [isMobile, positions, animateCameraTo]
  );

  const handleSelectNode = useCallback(
    (nodeId: string | null) => {
      setSelectedNodeId(nodeId);
      setSheetExpanded(false);
      if (nodeId && isMobile) {
        focusNodeOnMobile(nodeId);
      }
    },
    [isMobile, focusNodeOnMobile]
  );

  const handleJumpCluster = useCallback(
    (clusterId: MobileClusterId) => {
      setActiveCluster(clusterId);
      setSelectedNodeId(null);
      setSheetExpanded(false);
      const cam = MOBILE_CLUSTER_CAMERAS[clusterId];
      animateCameraTo(
        {
          x: PORTRAIT_VIEW_WIDTH / 2 - cam.x,
          y: PORTRAIT_VIEW_HEIGHT / 2 - cam.y,
        },
        cam.zoom
      );
    },
    [animateCameraTo]
  );

  // Mouse wheel / trackpad cursor-centered zoom
  useEffect(() => {
    if (viewMode !== 'graph') return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelCameraAnimation();
      const rect = svgEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const {
        zoom: curZoom,
        pan: curPan,
        viewWidth: vW,
        viewHeight: vH,
        maxPanX: mx,
        maxPanY: my,
      } = viewStateRef.current;

      const normalizedDelta =
        e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * 180 : e.deltaY;
      const zoomFactor = Math.exp(-normalizedDelta * 0.0016);
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number((curZoom * zoomFactor).toFixed(4)))
      );
      if (nextZoom === curZoom) return;

      const curVbW = vW / curZoom;
      const curVbH = vH / curZoom;
      const curVbX = (vW - curVbW) / 2 - curPan.x;
      const curVbY = (vH - curVbH) / 2 - curPan.y;

      const scale = Math.min(rect.width / curVbW, rect.height / curVbH);
      const renderedW = curVbW * scale;
      const renderedH = curVbH * scale;
      const offsetX = (rect.width - renderedW) / 2;
      const offsetY = (rect.height - renderedH) / 2;

      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left - offsetX) / renderedW));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top - offsetY) / renderedH));

      const worldX = curVbX + relX * curVbW;
      const worldY = curVbY + relY * curVbH;

      const nextVbW = vW / nextZoom;
      const nextVbH = vH / nextZoom;
      const nextVbX = worldX - relX * nextVbW;
      const nextVbY = worldY - relY * nextVbH;

      const nextPan = {
        x: Math.max(-mx, Math.min(mx, (vW - nextVbW) / 2 - nextVbX)),
        y: Math.max(-my, Math.min(my, (vH - nextVbH) / 2 - nextVbY)),
      };

      viewStateRef.current = { ...viewStateRef.current, zoom: nextZoom, pan: nextPan };
      setZoom(nextZoom);
      setPan(nextPan);
    };

    svgEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => svgEl.removeEventListener('wheel', handleWheel);
  }, [viewMode, cancelCameraAnimation]);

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

  // Responsive nodes with mobile radii applied when on portrait phones
  const activeNodes = useMemo(
    () =>
      ONTOLOGY_NODES.map((n) => {
        const mobile = MOBILE_NODE_LAYOUT[n.id];
        return isMobile && mobile ? { ...n, radius: mobile.radius } : n;
      }),
    [isMobile]
  );

  const selectedNode = useMemo(
    () => (selectedNodeId ? activeNodes.find((n) => n.id === selectedNodeId) ?? null : null),
    [selectedNodeId, activeNodes]
  );

  const selectedNodeIdx = useMemo(
    () => (selectedNodeId ? activeNodes.findIndex((n) => n.id === selectedNodeId) : -1),
    [selectedNodeId, activeNodes]
  );

  const handleStepNode = useCallback(
    (dir: -1 | 1) => {
      if (activeNodes.length === 0) return;
      const nextIdx =
        selectedNodeIdx < 0
          ? 0
          : (selectedNodeIdx + dir + activeNodes.length) % activeNodes.length;
      handleSelectNode(activeNodes[nextIdx].id);
    },
    [activeNodes, selectedNodeIdx, handleSelectNode]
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
        const target = activeNodes.find((n) => n.id === edge.target);
        return target
          ? { id: edge.id, direction: 'out' as const, predicate: edge.predicate, node: target }
          : null;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    const incoming = ONTOLOGY_EDGES.filter((e) => e.target === selectedNode.id)
      .map((edge) => {
        const source = activeNodes.find((n) => n.id === edge.source);
        return source
          ? { id: edge.id, direction: 'in' as const, predicate: edge.predicate, node: source }
          : null;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    return [...outgoing, ...incoming];
  }, [selectedNode, activeNodes]);

  const handleResetView = () => {
    setSelectedNodeId(null);
    setSheetExpanded(false);
    setActiveCluster('earth');
    setPositions(buildPositions(isMobile));
    const cam = getInitialCamera(isMobile);
    animateCameraTo(cam.pan, cam.zoom);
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
    const { zoom: curZoom, viewWidth: vW, viewHeight: vH } = viewStateRef.current;
    const vbW = vW / curZoom;
    const vbH = vH / curZoom;
    const scale = Math.min(rect.width / vbW, rect.height / vbH);
    return {
      x: dx / scale,
      y: dy / scale,
    };
  };

  const beginPinchIfReady = () => {
    if (activePointersRef.current.size !== 2) return;
    const pts = Array.from(activePointersRef.current.values());
    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
    cancelCameraAnimation();
    dragRef.current.kind = null;
    setDraggingNodeId(null);
    pinchRef.current = {
      startDist: dist,
      startZoom: viewStateRef.current.zoom,
      startPan: { ...viewStateRef.current.pan },
      startMidClientX: (pts[0].x + pts[1].x) / 2,
      startMidClientY: (pts[0].y + pts[1].y) / 2,
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);

    if (activePointersRef.current.size === 2) {
      beginPinchIfReady();
      return;
    }

    if ((e.target as Element).closest('[data-node-id]')) return;
    cancelCameraAnimation();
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
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    svgRef.current?.setPointerCapture(e.pointerId);

    if (activePointersRef.current.size === 2) {
      beginPinchIfReady();
      return;
    }

    cancelCameraAnimation();
    const pos = positions[nodeId] ?? { x: viewWidth / 2, y: viewHeight / 2 };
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
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Two-finger pinch-to-zoom + simultaneous midpoint pan
    if (activePointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const curDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      const curMidX = (pts[0].x + pts[1].x) / 2;
      const curMidY = (pts[0].y + pts[1].y) / 2;
      const pinch = pinchRef.current;

      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number((pinch.startZoom * (curDist / pinch.startDist)).toFixed(4)))
      );

      const rect = svgRef.current?.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        const { viewWidth: vW, viewHeight: vH, maxPanX: mx, maxPanY: my } = viewStateRef.current;
        const startVbW = vW / pinch.startZoom;
        const startVbH = vH / pinch.startZoom;
        const startVbX = (vW - startVbW) / 2 - pinch.startPan.x;
        const startVbY = (vH - startVbH) / 2 - pinch.startPan.y;

        const scaleStart = Math.min(rect.width / startVbW, rect.height / startVbH);
        const renderedW = startVbW * scaleStart;
        const renderedH = startVbH * scaleStart;
        const offsetX = (rect.width - renderedW) / 2;
        const offsetY = (rect.height - renderedH) / 2;

        const relStartX = (pinch.startMidClientX - rect.left - offsetX) / renderedW;
        const relStartY = (pinch.startMidClientY - rect.top - offsetY) / renderedH;
        const worldAnchorX = startVbX + relStartX * startVbW;
        const worldAnchorY = startVbY + relStartY * startVbH;

        const nextVbW = vW / nextZoom;
        const nextVbH = vH / nextZoom;
        const scaleNext = Math.min(rect.width / nextVbW, rect.height / nextVbH);
        const renderedNextW = nextVbW * scaleNext;
        const renderedNextH = nextVbH * scaleNext;
        const offsetNextX = (rect.width - renderedNextW) / 2;
        const offsetNextY = (rect.height - renderedNextH) / 2;

        const relCurX = (curMidX - rect.left - offsetNextX) / renderedNextW;
        const relCurY = (curMidY - rect.top - offsetNextY) / renderedNextH;

        const nextVbX = worldAnchorX - relCurX * nextVbW;
        const nextVbY = worldAnchorY - relCurY * nextVbH;

        const nextPan = {
          x: Math.max(-mx, Math.min(mx, (vW - nextVbW) / 2 - nextVbX)),
          y: Math.max(-my, Math.min(my, (vH - nextVbH) / 2 - nextVbY)),
        };

        setZoom(nextZoom);
        setPan(nextPan);
      }
      return;
    }

    // Subtle desktop space parallax from cursor position when not dragging
    if (!reducedMotion && !isMobile && !dragRef.current.kind) {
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
    // Slightly more forgiving tap threshold on touchscreens so finger micro-movement still registers as tap
    const tapThreshold = e.pointerType === 'touch' ? 10 : 6;
    if (Math.hypot(rawDx, rawDy) > tapThreshold) drag.moved = true;
    const delta = clientToSvgDelta(rawDx, rawDy);

    if (drag.kind === 'pan') {
      setPan({
        x: Math.max(-maxPanX, Math.min(maxPanX, drag.originX + delta.x)),
        y: Math.max(-maxPanY, Math.min(maxPanY, drag.originY + delta.y)),
      });
    } else if (drag.kind === 'node' && drag.nodeId && drag.moved) {
      // On touchscreens, dragging a planet pans the galaxy naturally instead of accidentally shifting planets out of place
      if (isMobile && e.pointerType === 'touch') {
        drag.kind = 'pan';
        drag.originX = viewStateRef.current.pan.x;
        drag.originY = viewStateRef.current.pan.y;
        drag.startClientX = e.clientX;
        drag.startClientY = e.clientY;
        setDraggingNodeId(null);
        return;
      }
      setPositions((prev) => ({
        ...prev,
        [drag.nodeId!]: {
          x: Math.max(64, Math.min(viewWidth - 64, drag.originX + delta.x)),
          y: Math.max(64, Math.min(viewHeight - 64, drag.originY + delta.y)),
        },
      }));
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }

    const drag = dragRef.current;
    setDraggingNodeId(null);
    if (drag.kind === 'node' && drag.nodeId && !drag.moved) {
      handleSelectNode(selectedNodeId === drag.nodeId ? null : drag.nodeId);
    } else if (drag.kind === 'pan' && !drag.moved && selectedNodeId) {
      setSelectedNodeId(null);
      setSheetExpanded(false);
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

  const rootPos = positions['kalidas'] ?? (isMobile ? { x: 310, y: 560 } : { x: 815, y: 460 });

  const vbWidth = viewWidth / zoom;
  const vbHeight = viewHeight / zoom;
  const vbX = (viewWidth - vbWidth) / 2 - pan.x;
  const vbY = (viewHeight - vbHeight) / 2 - pan.y;

  const selectedMeta = selectedNode ? ONTOLOGY_TYPE_META[selectedNode.type] : null;
  const selectedPlanet = selectedNode ? getPlanetSpec(selectedNode.id) : null;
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
              <PlanetSvgDefs nodes={activeNodes} />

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
                r={isMobile ? 165 : 175}
                fill="none"
                strokeWidth="0.9"
                strokeDasharray="3 10"
                className="animate-orbit-slow stroke-slate-400/35 dark:stroke-[#F5B82E]/20"
              />
              <circle
                r={isMobile ? 270 : 310}
                fill="none"
                strokeWidth="0.85"
                strokeDasharray="2 14"
                className="animate-orbit-reverse stroke-slate-400/30 dark:stroke-sky-300/14"
              />
              <circle
                r={isMobile ? 420 : 525}
                fill="none"
                strokeWidth="0.75"
                strokeDasharray="1 18"
                className="animate-orbit-slow stroke-slate-400/25 dark:stroke-white/10"
              />
              {!isMobile && (
                <circle
                  r={695}
                  fill="none"
                  strokeWidth="0.7"
                  strokeDasharray="1 22"
                  className="animate-orbit-reverse stroke-slate-400/20 dark:stroke-white/8"
                />
              )}
            </g>

            {/* Constellation Filament Edges + Traveling Starlight Pulses */}
            <g>
              {ONTOLOGY_EDGES.map((edge, edgeIdx) => {
                const sNode = activeNodes.find((n) => n.id === edge.source);
                const tNode = activeNodes.find((n) => n.id === edge.target);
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

                const curveOffset = isMobile ? 12 : 20;
                const midX = (startX + endX) / 2 - uy * curveOffset;
                const midY = (startY + endY) / 2 + ux * curveOffset;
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

                    {showLabel && (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <rect
                          x={-(edge.predicate.length * 3.2 + 8)}
                          y={-9.5}
                          width={edge.predicate.length * 6.4 + 16}
                          height={19}
                          rx={6}
                          className="fill-white/92 stroke-slate-300 dark:fill-[#090D1A]/90 dark:stroke-[#F5B82E]/35"
                          strokeWidth="0.9"
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-slate-800 font-mono text-[9px] font-medium dark:fill-[#F9D67A]"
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
              {activeNodes.map((node, idx) => {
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
                    aria-label={`${node.label} (${planetSpec.planetName}), ${ONTOLOGY_TYPE_META[node.type].label}. Tap to open details`}
                    aria-expanded={isSelected}
                    onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                    onMouseEnter={() => {
                      if (!isMobile) setHoveredNodeId(node.id);
                    }}
                    onMouseLeave={() => {
                      if (!isMobile) setHoveredNodeId(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectNode(selectedNodeId === node.id ? null : node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <g
                      className={!reducedMotion && !isDragging ? 'animate-star-drift' : undefined}
                      style={
                        !reducedMotion && !isDragging
                          ? { animationDelay: `${(idx % 6) * 0.7}s` }
                          : undefined
                      }
                    >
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

                        {/* Explicit touch-friendly hit target (generous padding on mobile phones) */}
                        <circle
                          r={node.radius + (isMobile ? 9 : 0)}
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
          <div className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 pt-20 pb-28 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white/88 p-4 backdrop-blur-xl sm:p-6 dark:border-white/12 dark:bg-[#0A0F1D]/85">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Accessible Planetary Directory · Select any planet to inspect details
              </p>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
                {activeNodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  const meta = ONTOLOGY_TYPE_META[node.type];
                  const planet = getPlanetSpec(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      aria-expanded={isSelected}
                      className={`flex min-h-[60px] w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:focus-visible:ring-[#F5B82E] ${
                        isSelected
                          ? 'bg-slate-100 dark:bg-white/[0.08]'
                          : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                          {node.label}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-300">
                          {planet.planetName} · {meta.label} · {node.timeframe}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-300" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Floating Cluster Switcher & Quick Controls (< md) */}
        <div className="pointer-events-none fixed inset-x-3 bottom-0 z-20 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl border border-slate-300/80 bg-white/88 p-1.5 shadow-lg backdrop-blur-xl dark:border-white/14 dark:bg-[#090D1A]/88">
            {viewMode === 'graph' ? (
              <div className="flex flex-1 items-center gap-0.5 overflow-x-auto">
                {(['earth', 'experience', 'skills', 'roles'] as const).map((clusterId) => {
                  const isActive = activeCluster === clusterId && !selectedNodeId;
                  return (
                    <button
                      key={clusterId}
                      type="button"
                      onClick={() => handleJumpCluster(clusterId)}
                      className={`flex h-10 flex-1 items-center justify-center rounded-xl px-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:focus-visible:ring-[#F5B82E] ${
                        isActive
                          ? 'bg-[#111218] text-white dark:bg-[#F5B82E] dark:text-[#070709]'
                          : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      {MOBILE_CLUSTER_CAMERAS[clusterId].label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="px-3 text-xs font-medium text-slate-600 dark:text-slate-300">
                19 Planets · Directory
              </span>
            )}

            <div className="flex items-center gap-0.5 border-l border-slate-300/70 pl-1 dark:border-white/12">
              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'graph' ? 'list' : 'graph'))}
                aria-label={viewMode === 'graph' ? 'Switch to directory list view' : 'Switch to galaxy graph view'}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-800 transition-colors hover:bg-slate-200/70 dark:text-slate-100 dark:hover:bg-white/[0.1]"
              >
                {viewMode === 'graph' ? <List className="h-4 w-4" /> : <Network className="h-4 w-4" />}
              </button>

              {viewMode === 'graph' && (
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset galaxy view"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-800 transition-colors hover:bg-slate-200/70 dark:text-slate-100 dark:hover:bg-white/[0.1]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Floating Space-Glass Legend & Controls (>= md) */}
        <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 hidden items-center justify-between gap-3 md:flex">
          <div className="pointer-events-auto flex items-center gap-4 rounded-xl border border-slate-300/70 bg-white/82 px-4 py-2 text-xs backdrop-blur-xl dark:border-white/12 dark:bg-[#090D1A]/78">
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
              Scroll to zoom · Click any planet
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
                  <span>List</span>
                </>
              ) : (
                <>
                  <Network className="h-3.5 w-3.5" />
                  <span>Graph</span>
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

      {/* Responsive Detail Popover: Half-Height Expandable Bottom Sheet on Mobile, Side Glass Card on Desktop */}
      <AnimatePresence>
        {selectedNode && selectedMeta && selectedPlanet && (
          <motion.aside
            key="ontology-popover"
            initial={
              reducedMotion
                ? false
                : isMobile
                  ? { opacity: 0, y: 48 }
                  : { opacity: 0, x: 28, scale: 0.985 }
            }
            animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, x: 0, scale: 1 }}
            exit={
              reducedMotion
                ? undefined
                : isMobile
                  ? { opacity: 0, y: 40 }
                  : { opacity: 0, x: 24, scale: 0.985 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
            }
            role="dialog"
            aria-label={`${selectedNode.label} details`}
            aria-live="polite"
            className={`fixed z-30 flex flex-col justify-between overflow-hidden border border-slate-300/80 bg-white/95 shadow-2xl backdrop-blur-2xl transition-[height] duration-200 dark:border-white/14 dark:bg-[#0A0F1D]/94 ${
              isMobile
                ? `inset-x-0 bottom-0 rounded-t-3xl border-b-0 ${sheetExpanded ? 'h-[86dvh]' : 'h-[56dvh]'}`
                : 'right-5 top-20 bottom-5 w-[420px] rounded-2xl'
            }`}
          >
            {/* Mobile Bottom Sheet Top Handle & Prev/Next Planet Switcher */}
            {isMobile && (
              <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2 dark:border-white/10">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStepNode(-1)}
                    aria-label="Previous planet"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    {selectedNodeIdx + 1} / {activeNodes.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepNode(1)}
                    aria-label="Next planet"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSheetExpanded((v) => !v)}
                  aria-label={sheetExpanded ? 'Collapse detail sheet' : 'Expand detail sheet'}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.08]"
                >
                  {sheetExpanded ? (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      Collapse
                    </>
                  ) : (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      Expand
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectNode(null)}
                  aria-label="Close detail sheet"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-white/14 dark:text-slate-200 dark:hover:bg-white/[0.1]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${selectedMeta.textAccentClass}`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${selectedMeta.dotClass}`}
                      aria-hidden="true"
                    />
                    {selectedPlanet.planetName}
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-white/25">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {selectedNode.timeframe}
                  </span>
                </div>

                {!isMobile && (
                  <button
                    type="button"
                    onClick={() => handleSelectNode(null)}
                    aria-label="Close detail panel"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/14 dark:text-slate-200 dark:hover:bg-white/[0.1] dark:hover:text-white dark:focus-visible:ring-[#F5B82E]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <h1 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950 sm:mt-3 sm:text-2xl dark:text-white">
                {selectedNode.label}
              </h1>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {selectedNode.subtitle}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:mt-4 dark:text-slate-200">
                {selectedNode.summary}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-4 sm:mt-5 sm:pt-5 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {selectedNode.sectionLabel}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-800 sm:mt-3 sm:space-y-2.5 dark:text-slate-100">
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

              <div className="mt-4 border-t border-slate-200 pt-4 sm:mt-5 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Skills & Focus
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedNode.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-4 sm:mt-5 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Connected Planets
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                  {connectedRelations.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => handleSelectNode(rel.node.id)}
                      className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-left transition-colors hover:border-[#B45309]/50 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#F5B82E]/50 dark:focus-visible:ring-[#F5B82E]"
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

            <div className="border-t border-slate-200 bg-slate-50/80 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-3.5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-700 dark:text-slate-200">
                <div className="flex min-w-0 items-center gap-2.5">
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
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-[11px] transition-colors hover:border-[#B45309]/50 hover:text-[#B45309] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/12 dark:hover:border-[#F5B82E]/50 dark:hover:text-[#F5B82E] dark:focus-visible:ring-[#F5B82E]"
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
