"use client";
import { useState, useEffect, useRef } from "react";
import { Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  onActiveNodeChange?: (nodeId: number | null) => void;
}

export default function RadialOrbitalTimeline({
  timelineData,
  onActiveNodeChange,
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [autoFocusId, setAutoFocusId] = useState<number | null>(null);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, []);

  const handleNodeEnter = (id: number) => {
    setActiveNode(id);
    setAutoRotate(false);

    const relatedItems = getRelatedItems(id);
    const newPulseEffect: Record<number, boolean> = {};
    relatedItems.forEach((relId) => {
      newPulseEffect[relId] = true;
    });
    setPulseEffect(newPulseEffect);
  };

  const handleNodeLeave = () => {
    setActiveNode(null);
    setAutoRotate(true);
    setPulseEffect({});
  };

  const setActiveNode = (id: number | null) => {
    setExpandedItems((prev) => {
      const newState: Record<number, boolean> = {};
      if (id !== null) {
        newState[id] = true;
      }
      return newState;
    });

    if (onActiveNodeChange) {
      onActiveNodeChange(id);
    }
  };

  useEffect(() => {
    let rotationTimer: NodeJS.Timeout;

    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => (prev + 0.5) % 360);
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate]);

  // Automatic focus based on rotation position
  useEffect(() => {
    if (!autoRotate || !mounted || !onActiveNodeChange) return;

    // Focus angle 180 is the Left side (closest to the text content box)
    const focusAngle = 180;
    let closestNodeId: number | null = null;
    let minDiff = 360;

    timelineData.forEach((item, index) => {
      const nodeAngle = ((index / timelineData.length) * 360 + rotationAngle) % 360;
      const diff = Math.abs(nodeAngle - focusAngle);
      const normalizedDiff = Math.min(diff, 360 - diff);

      if (normalizedDiff < minDiff) {
        minDiff = normalizedDiff;
        closestNodeId = item.id;
      }
    });

    // Threshold to ensure stable selection at the focus point
    if (minDiff < 45) {
      onActiveNodeChange(closestNodeId);
      setAutoFocusId(closestNodeId);
    } else {
      setAutoFocusId(null);
    }
  }, [rotationAngle, autoRotate, timelineData, mounted, onActiveNodeChange]);

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 180;
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.5,
      Math.min(1, 0.5 + 0.5 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const getStatusColor = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed": return "#2563EB";
      case "in-progress": return "#60A5FA";
      case "pending": return "#94A3B8";
      default: return "#94A3B8";
    }
  };

  if (!mounted) {
    return <div className="w-full aspect-square max-w-[500px]" />;
  }

  return (
    <div
      className="w-full aspect-square max-w-[500px] flex items-center justify-center overflow-visible relative"
      ref={containerRef}
    >
      <div className="relative w-full h-full flex items-center justify-center">

        {/* Center Node */}
        <div className="absolute w-20 h-20 rounded-full flex items-center justify-center z-10"
          style={{
            background: 'rgba(37,99,235,0.08)',
            border: '1.5px solid rgba(37,99,235,0.3)',
            boxShadow: '0 0 40px rgba(37,99,235,0.15), inset 0 0 20px rgba(37,99,235,0.05)',
          }}
        >
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: 'rgba(37,99,235,0.1)', animationDuration: '3s' }} />
          <Zap className="text-[#2563EB]" size={28} style={{ filter: 'drop-shadow(0 0 12px rgba(37,99,235,0.8))' }} />
        </div>

        {/* Orbit Ring 1 — outermost */}
        <div className="absolute w-[370px] h-[370px] rounded-full pointer-events-none"
          style={{ border: '1px dashed rgba(15,23,42,0.15)' }} />

        {/* Orbit Ring 2 — middle */}
        <div className="absolute w-[290px] h-[290px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(37,99,235,0.25)' }} />

        {/* Orbit Ring 3 — innermost */}
        <div className="absolute w-[200px] h-[200px] rounded-full pointer-events-none"
          style={{ border: '1px dashed rgba(15,23,42,0.1)' }} />

        {/* Subtle center glow only — no purple background */}
        <div className="absolute w-[240px] h-[240px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.04) 0%, transparent 70%)' }} />

        {timelineData.map((item, index) => {
          const position = calculateNodePosition(index, timelineData.length);
          const isExpanded = expandedItems[item.id];
          const isAutoFocused = autoFocusId === item.id;
          const isPulsing = pulseEffect[item.id];
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="absolute transition-all duration-700"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                zIndex: isExpanded ? 200 : position.zIndex,
                opacity: isExpanded || isAutoFocused ? 1 : position.opacity,
              }}
              onMouseEnter={() => handleNodeEnter(item.id)}
              onMouseLeave={handleNodeLeave}
            >
              {/* Pulse aura on related nodes */}
              {isPulsing && (
                <div className="absolute rounded-full -inset-3 animate-ping opacity-30"
                  style={{ background: 'rgba(37,99,235,0.15)', animationDuration: '1.5s' }} />
              )}

              <motion.div
                animate={{
                  scale: isExpanded ? 1.25 : isAutoFocused ? 1.15 : 1,
                  backgroundColor: isExpanded || isAutoFocused ? 'rgba(37,99,235,0.15)' : 'rgba(255,255,255,0.95)',
                  borderColor: isExpanded || isAutoFocused ? '#2563EB' : 'rgba(15,23,42,0.08)',
                  color: isExpanded || isAutoFocused ? '#2563EB' : '#475569',
                }}
                className="w-11 h-11 rounded-xl flex items-center justify-center border backdrop-blur-xl cursor-pointer transition-all duration-300 relative shadow-sm"
                style={{
                  boxShadow: isExpanded ? '0 0 20px rgba(37,99,235,0.3)' : '0 2px 8px rgba(15,23,42,0.04)',
                }}
              >
                <Icon size={18} className={isExpanded || isAutoFocused ? "text-[#2563EB]" : "text-[#475569]"} />
                {/* Node Label — active is blue, inactive is slate */}
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className={`text-[9px] font-mono font-semibold uppercase tracking-wider ${isExpanded || isAutoFocused ? "text-[#2563EB]" : "text-[#475569]"}`}>
                    {item.title.split(' ')[0]}
                  </span>
                </div>
              </motion.div>

              {/* Tooltip Card */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.92 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-16 left-1/2 -translate-x-1/2 w-60 z-[300] pointer-events-none"
                  >
                    <div className="rounded-xl overflow-hidden"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(37,99,235,0.2)',
                        boxShadow: '0 20px 40px rgba(15,23,42,0.1), 0 0 0 1px rgba(37,99,235,0.05)',
                      }}
                    >
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded"
                            style={{
                              backgroundColor: `${getStatusColor(item.status)}15`,
                              color: getStatusColor(item.status),
                            }}
                          >
                            {item.status.replace('-', ' ')}
                          </span>
                          <span className="text-[10px] font-mono text-[#475569]/70">
                            {item.date}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                          {item.title}
                        </h3>
                        <div className="text-[10px] font-mono text-[#475569]/70 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Zap size={8} className="text-[#2563EB]" />
                          Signal Volume — {item.energy}%
                        </div>
                        <div className="w-full h-1 bg-[#E2E8F0] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.energy}%` }}
                            transition={{ duration: 0.6 }}
                            className="h-full rounded-full"
                            style={{ background: 'linear-gradient(to right, rgba(37,99,235,0.5), #2563EB)' }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
