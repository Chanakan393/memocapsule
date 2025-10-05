// src/components/Profile/Timeline.tsx
"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { CapsuleType } from "@/utils/capsuleUtils";
import { motion, AnimatePresence } from "framer-motion";

interface TimelineProps {
  capsules: CapsuleType[];
}

const Timeline: React.FC<TimelineProps> = ({ capsules }) => {
  const [activeDayPosts, setActiveDayPosts] = useState<CapsuleType[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTimeline, setShowTimeline] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");

  // สร้าง list ปี
  const years = useMemo(() => {
    const uniqueYears = Array.from(
      new Set(capsules.map(c => new Date(c.targetDate).getFullYear()))
    ).sort((a, b) => b - a);
    return uniqueYears;
  }, [capsules]);

  // กรองแคปซูลตามปีที่เลือก
  const filteredCapsules = useMemo(() => {
    if (selectedYear === "all") return capsules;
    return capsules.filter(c => new Date(c.targetDate).getFullYear() === selectedYear);
  }, [capsules, selectedYear]);

  // จัดกลุ่มแคปซูลตามวัน
  const capsulesByDate = useMemo(() => {
    const grouped: Record<string, CapsuleType[]> = {};
    filteredCapsules.forEach(c => {
      const key = new Date(c.targetDate).toDateString();
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(c);
    });
    return grouped;
  }, [filteredCapsules]);

  const openModal = (dayCapsules: CapsuleType[]) => {
    setActiveDayPosts(dayCapsules);
    setActiveIndex(0);
  };

  const closeModal = () => {
    setActiveDayPosts([]);
    setActiveIndex(0);
  };

  if (!capsules.length)
    return <p className="text-gray-400 mt-4">No capsules yet.</p>;

  return (
    <div className="border-t border-gray-200 pt-6 mb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <button
            className="text-blue-600 hover:underline text-sm"
            onClick={() => setShowTimeline(prev => !prev)}
          >
            {showTimeline ? "Hide" : "Show"}
          </button>

          <label htmlFor="year-select" className="sr-only">
            Select year
          </label>
          <select
            id="year-select"
            className="border border-gray-300 rounded px-2 py-1 text-sm"
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value === "all" ? "all" : Number(e.target.value))}
          >
            <option value="all">All years</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      {/* Timeline */}
      {showTimeline && (
        <div className="flex flex-col gap-8">
          {years
            .filter(y => selectedYear === "all" || y === selectedYear)
            .map(year => {
              const yearCapsules = filteredCapsules.filter(c => new Date(c.targetDate).getFullYear() === year);
              return (
                <div key={year}>
                  <h4 className="text-sm font-semibold mb-2">{year}</h4>
                  <div className="relative flex items-center h-8">
                    {/* เส้น timeline */}
                    <div className="absolute inset-0 h-1 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                    <div className="flex justify-between w-full">
                      {yearCapsules.map((c, idx) => {
                        const dayKey = new Date(c.targetDate).toDateString();
                        return (
                          <div
                            key={idx}
                            className="relative cursor-pointer"
                            onClick={() => openModal(capsulesByDate[dayKey])}
                          >
                            <motion.div
                              className="w-4 h-4 bg-blue-500 rounded-full"
                              whileHover={{ scale: 1.2 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {activeDayPosts.length > 0 && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 relative shadow-2xl overflow-hidden"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              {activeDayPosts.map((c, i) => (
                <div key={c.id} className={i === activeIndex ? "block" : "hidden"}>
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={c.creatorAvatar}
                      alt={c.creator}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{c.creator}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(c.targetDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="ml-auto px-2 py-1 text-xs rounded-full bg-gray-200 dark:bg-gray-700">
                      {c.isPrivate ? "Private" : "Public"}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold mb-2">{c.title}</h4>
                  <p className="mb-3 text-gray-700 dark:text-gray-200">{c.content}</p>

                  {c.imageSrc && (
                    <div className="relative w-full h-64 rounded-md overflow-hidden mb-3">
                      <Image src={c.imageSrc} alt={c.title} fill style={{ objectFit: "cover" }} />
                    </div>
                  )}

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Mood: {c.mood.emoji} {c.mood.name}
                  </p>
                </div>
              ))}

              {/* Navigation */}
              {activeDayPosts.length > 1 && (
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() =>
                      setActiveIndex(prev => prev === 0 ? activeDayPosts.length - 1 : prev - 1)
                    }
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() =>
                      setActiveIndex(prev => prev === activeDayPosts.length - 1 ? 0 : prev + 1)
                    }
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Next
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Timeline;
