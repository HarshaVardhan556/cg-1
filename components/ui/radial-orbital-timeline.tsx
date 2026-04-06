"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Link, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        setRotationAngle((prev) => (prev + 0.25) % 360);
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
        return "text-white bg-[#4F6EF7] border-transparent";
      case "in-progress":
        return "text-white bg-[#06B6D4] border-transparent";
      case "pending":
        return "text-slate-500 bg-slate-100 border-slate-200";
      default:
        return "text-slate-500 bg-slate-100";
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
        
        {/* Core Center */}
        <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-[#4F6EF7] to-[#06B6D4] shadow-[0_0_30px_rgba(79,110,247,0.2)] flex items-center justify-center z-10 border border-white/50">
          <div className="absolute w-20 h-20 rounded-full border border-indigo-100 animate-ping opacity-30"></div>
          <Zap className="text-white fill-white" size={20} />
        </div>

        {/* Orbit Path */}
        <div className="absolute w-[360px] h-[360px] rounded-full border border-slate-200/60 pointer-events-none"></div>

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
              {/* Aura */}
              <div
                className={`absolute rounded-full -inset-4 transition-all duration-500 ${
                  isPulsing ? "bg-indigo-500/10 scale-125" : "bg-transparent"
                }`}
              />

              <motion.div
                animate={{ 
                  scale: isExpanded ? 1.25 : 1,
                  backgroundColor: isExpanded ? "#4F6EF7" : "#FFFFFF",
                  color: isExpanded ? "#FFFFFF" : "#64748B",
                }}
                className={`
                  w-10 h-10 rounded-xl flex items-center justify-center
                  border border-slate-200 shadow-sm cursor-pointer
                  transition-colors duration-300
                `}
              >
                <Icon size={18} />
              </motion.div>

              {/* Tooltip Card - Only visible on hover/expand */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-14 left-1/2 -translate-x-1/2 w-64 z-[300] pointer-events-none"
                  >
                    <Card className="bg-white border-slate-200 shadow-xl overflow-hidden">
                      <CardHeader className="p-4 pb-2">
                        <div className="flex justify-between items-center mb-2">
                          <Badge className={`px-2 py-0 rounded-full text-[8px] font-black uppercase tracking-widest leading-none h-4 ${getStatusStyles(item.status)}`}>
                            {item.status.replace('-', ' ')}
                          </Badge>
                          <span className="text-[9px] font-mono text-slate-400 font-bold tracking-tighter">
                            {item.date}
                          </span>
                        </div>
                        <CardTitle className="text-xs font-display font-black text-slate-900 tracking-tight">
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-[10px] text-slate-500 leading-relaxed font-medium">
                        <p className="line-clamp-3">{item.content}</p>
                        
                        <div className="mt-3 pt-3 border-t border-slate-100">
                          <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider mb-1.5 text-slate-400">
                            <span className="flex items-center gap-1">
                              <Zap size={10} className="text-[#4F6EF7]" />
                              Intensity
                            </span>
                            <span className="text-slate-900">{item.energy}%</span>
                          </div>
                          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.energy}%` }}
                              className="h-full bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4]"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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
