// src/components/Profile/ProfileCard.tsx

import React from 'react';
import Image from 'next/image';
import { Edit2, Zap } from 'lucide-react';

export interface Profile {
  name: string;
  bio: string;
  isVerified: boolean;
  postCount: number;
  avatarUrl: string;
}

interface ProfileCardProps {
  profile: Profile;
  onEditClick: () => void;
}

export default function ProfileCard({ profile, onEditClick }: ProfileCardProps) {
  return (
    // ปรับใช้ rounded-3xl, shadow-2xl และเพิ่มเอฟเฟกต์ Dark Mode
    <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-8 sm:p-12 w-full transition-shadow duration-300">
      
      {/* ส่วนหัว: รูป, ชื่อ, ปุ่มแก้ไข */}
      <div className="flex flex-col items-center sm:flex-row sm:items-start sm:justify-between mb-8 border-b border-gray-100 dark:border-gray-700 pb-6">
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          {/* รูปโปรไฟล์: ใหญ่ขึ้นและมีขอบสีฟ้าอ่อน */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-blue-200 dark:border-blue-400 shadow-inner transition-transform duration-300 hover:scale-[1.02]">
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              layout="fill"
              objectFit="cover"
              className="object-cover"
            />
          </div>
          
          {/* ชื่อและ Bio สั้นๆ */}
          <div className="text-center sm:text-left pt-2">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center justify-center sm:justify-start">
              {profile.name}
              {profile.isVerified && (
                <span className="ml-2 text-blue-500" title="Verified Account">
                  <Zap className="w-5 h-5 fill-blue-500" /> 
                </span>
              )}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {profile.bio.substring(0, 50)}...
            </p>
          </div>
        </div>
        
        {/* ปุ่มแก้ไขโปรไฟล์ */}
        <button
          onClick={onEditClick}
          className="mt-6 sm:mt-0 px-6 py-2 text-base font-semibold text-white bg-blue-600 rounded-full shadow-md hover:bg-blue-700 transition duration-300 flex items-center gap-2 transform hover:scale-105"
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
      </div>

      {/* ส่วน Bio เต็ม */}
      <div className="text-left mb-8 px-2">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">About Me</h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
          {profile.bio}
        </p>
      </div>

      {/* ส่วนสถิติ */}
      <div className="flex justify-start border-t border-gray-100 dark:border-gray-700 pt-6 px-2">
        <div className="text-left pr-10">
          <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{profile.postCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Total Capsules</p>
        </div>
        {/* สามารถเพิ่มสถิติอื่นๆ เช่น Followers, Saved Items ได้ที่นี่ */}
        <div className="text-left">
          <p className="text-3xl font-extrabold text-gray-900 dark:text-white">12K</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Followers</p>
        </div>
      </div>
    </div>
  );
}
