// src/components/CreateCapsuleForm/MoodPicker.tsx

"use client";
import React from "react";
import { motion } from "framer-motion";

const moodOptions = [
  { name: "Happy", emoji: "😄" },
  { name: "Sad", emoji: "😢" },
  { name: "Excited", emoji: "🤩" },
  { name: "Calm", emoji: "😌" },
  { name: "Angry", emoji: "😡" },
  { name: "Tired", emoji: "😴" },
];

interface MoodPickerProps {
  selectedMood: string[];
  onToggleMood: (mood: string) => void;
}

const MoodPicker: React.FC<MoodPickerProps> = ({ selectedMood, onToggleMood }) => {
  return (
    <div className="flex flex-wrap gap-2 mt-2 sm:mt-3">
      {moodOptions.map((m) => {
        const isSelected = selectedMood.includes(m.name);
        return (
          <motion.button
            key={m.name}
            type="button"
            onClick={() => onToggleMood(m.name)}
            whileTap={{ scale: 0.95 }}
            className={`
              w-20 h-12 rounded-lg flex items-center justify-center border text-sm sm:text-base
              ${isSelected 
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
              }
              perspective
            `}
          >
            <div
              className={`relative w-full h-full transform-style-preserve-3d ${
                isSelected ? "rotate-y-180" : "rotate-y-0"
              }`}
            >
              {/* Front */}
              <div className="absolute w-full h-full flex items-center justify-center backface-hidden">
                {m.emoji} {m.name}
              </div>
              {/* Back */}
              <div className="absolute w-full h-full flex items-center justify-center bg-blue-500 text-white backface-hidden rotate-y-180">
                ✓
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};

export default MoodPicker;
