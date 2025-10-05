// src/utils/capsuleUtils.ts

// ------------------------------
// ตัวเลือกอารมณ์สำหรับ Capsule
// ------------------------------
export interface MoodOption {
  name: string;
  emoji: string;
  color: string;
}

export const moodOptions: MoodOption[] = [
  { name: "Happy", emoji: "😄", color: "text-yellow-600 bg-yellow-100" },
  { name: "Sad", emoji: "😢", color: "text-blue-600 bg-blue-100" },
  { name: "Excited", emoji: "🤩", color: "text-red-600 bg-red-100" },
  { name: "Calm", emoji: "😌", color: "text-green-600 bg-green-100" },
  { name: "Angry", emoji: "😡", color: "text-rose-600 bg-rose-100" },
  { name: "Tired", emoji: "😴", color: "text-gray-600 bg-gray-100" },
];

// ------------------------------
// โครงสร้าง Capsule หลัก
// ------------------------------
export interface CapsuleType {
  id: number;
  title: string;
  creator: string;
  creatorAvatar: string;
  imageSrc?: string;
  mood: MoodOption; // ใช้ moodOptions แบบ object
  targetDate: Date;
  views: number;
  bookmarked: boolean;
  content?: string;  // ข้อความหลักของ Capsule
  postText?: string; // ข้อความอนาคต (บันทึกแรก)
  isPrivate?: boolean; // ✅ เพิ่ม: โหมดส่วนตัว (true=private)
  crossed?: boolean;   // ✅ เพิ่ม: ขีดทับ (UI effect)
}

// ------------------------------
// ฟังก์ชัน format views (แสดงยอดวิว)
// ------------------------------
export const formatViews = (views: number): string =>
  views >= 1000 ? (views / 1000).toFixed(1) + "k" : views.toString();

// ------------------------------
// ฟังก์ชันช่วยดึง postText แบบบันทึกแรก
// ------------------------------
import { posts } from "@/data/posts";
export const getFirstPostText = (capsule: CapsuleType): string => {
  return capsule.postText || posts[0];
};
