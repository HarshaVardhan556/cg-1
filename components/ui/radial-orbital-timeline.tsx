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
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNodeEnter = (id: number) => {
    setActiveNode(id);
    setAutoRotate(false);
    
    // Pulse related nodes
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
        setRotationAngle((prev) => (prev + 0.2) % 360);
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate]);

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 180; 
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.3,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-white bg-brand-purple border-transparent";
      case "in-progress":
        return "text-white bg-brand-violet border-transparent";
      case "pending":
        return "text-brand-slate/50 bg-white/5 border-brand-violet/20";
      default:
        return "text-brand-slate/50 bg-white/5";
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
        
        {/* Core Center - Hexagonal Grid Logic */}
        <div className="absolute w-24 h-24 rounded-full bg-brand-slate border-2 border-brand-violet/40 shadow-brand-glow flex items-center justify-center z-10 transition-all duration-500">
          <div className="absolute inset-0 bg-brand-violet/20 animate-ping rounded-full scale-125 opacity-50" />
          <div className="absolute inset-0 bg-brand-electric/10 blur-xl rounded-full" />
           <Zap className="text-brand-pink fill-brand-pink filter drop-shadow-[0_0_15px_rgba(210,136,242,0.9)]" size={32} />
        </div>

        {/* Multiple Orbit Paths for Depth */}
        <div className="absolute w-[360px] h-[360px] rounded-full border border-brand-violet/20 border-dashed pointer-events-none animate-orbit-spin-slow"></div>
        <div className="absolute w-[280px] h-[280px] rounded-full border border-brand-electric/20 border-dashed pointer-events-none animate-orbit-spin-slow-reverse"></div>
        <div className="absolute w-[440px] h-[440px] rounded-full border border-brand-pink/10 animate-pulse pointer-events-none"></div>
        
        {/* Subtle Background Glows specifically for this component */}
        <div className="absolute w-[300px] h-[300px] bg-brand-violet/10 blur-[80px] rounded-full animate-pulse pointer-events-none" />
        <div className="absolute -inset-20 bg-[radial-gradient(circle_at_center,rgba(123,108,217,0.05),transparent_70%)] pointer-events-none" />

        {timelineData.map((item, index) => {
          const position = calculateNodePosition(index, timelineData.length);
          const isExpanded = expandedItems[item.id];
          const isPulsing = pulseEffect[item.id];
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="absolute transition-all duration-700"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                zIndex: isExpanded ? 200 : position.zIndex,
                opacity: isExpanded ? 1 : position.opacity,
              }}
              onMouseEnter={() => handleNodeEnter(item.id)}
              onMouseLeave={handleNodeLeave}
            >
              {/* Aura - Brand Reactive */}
              <div
                className={`absolute rounded-full -inset-4 transition-all duration-500 ${
                  isPulsing ? "bg-brand-violet/5 scale-125" : "bg-transparent"
                }`}
              />

              <motion.div
                animate={{ 
                  scale: isExpanded ? 1.3 : 1,
                  backgroundColor: isExpanded ? "#270F59" : "rgba(1,13,38,0.8)",
                  borderColor: isExpanded ? "#D288F2" : "rgba(123,108,217,0.2)",
                  color: isExpanded ? "#FFFFFF" : "rgba(255,255,255,0.4)",
                }}
                className={`
                  w-11 h-11 rounded-xl flex items-center justify-center
                  border backdrop-blur-xl shadow-brand-glow cursor-pointer
                  transition-all duration-300
                `}
              >
                <Icon size={18} />
              </motion.div>

              {/* Tooltip Card - Brand Overhaul */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute top-16 left-1/2 -translate-x-1/2 w-64 z-[300] pointer-events-none"
                  >
                    <div className="glass-dark border border-brand-violet/30 rounded-2xl shadow-brand-glow2 overflow-hidden">
                      <div className="p-4 pb-2">
                        <div className="flex justify-between items-center mb-3">
                          <span className={`inline-flex items-center px-4 h-5 rounded-full text-[9px] font-mono font-black uppercase tracking-widest ${getStatusStyles(item.status)}`}>
                            {item.status.replace('-', ' ')}
                          </span>
                          <span className="text-[10px] font-mono text-white/30 font-bold uppercase tracking-widest">
                            {item.date}
                          </span>
                        </div>
                        <h3 className="text-sm font-display font-black text-white tracking-tight">
                          {item.title}
                        </h3>
                      </div>
                      <div className="p-4 pt-0 mt-3 border-t border-white/5">
                        <div className="flex justify-between items-center text-[10px] font-mono font-black uppercase tracking-widest mb-2 text-white/30">
                          <span className="flex items-center gap-2">
                            <Zap size={10} className="text-brand-pink" />
                            Data Volume
                          </span>
                          <span className="text-white">{item.energy}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.energy}%` }}
                            className="h-full"
                             style={{ background: 'linear-gradient(to right, #270F59, #7B6CD9, #D288F2)' }}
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
