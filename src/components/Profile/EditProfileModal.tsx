// src/components/Profile/EditProfileModal.tsx

"use client";
import React, { useRef } from "react";
import { X, Camera } from "lucide-react";
import Image from "next/image";

export interface Profile {
  name: string;
  bio: string;
  isVerified: boolean;
  postCount: number;
  avatarUrl: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  profile: Profile;
  onClose: () => void;
  onUpdateField: (field: "name" | "bio" | "avatarUrl", value: string) => void;
}

export default function EditProfileModal({
  isOpen,
  profile,
  onClose,
  onUpdateField,
}: EditProfileModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !profile) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => onUpdateField("avatarUrl", reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold">Edit Profile</h3>
          <button onClick={onClose} aria-label="Close edit profile modal">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-700 shadow-xl group">
            <Image
              src={profile.avatarUrl}
              alt="Avatar Preview"
              fill
              className="object-cover"
            />
            <button
              aria-label="Change profile picture"
              className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-full"
              onClick={() => fileInputRef.current?.click()}
            >
              <Camera className="w-8 h-8" />
            </button>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            className="hidden"
            aria-label="Upload new profile image"
            onChange={handleFileChange}
          />
        </div>

        {/* Name */}
        <div className="mb-4">
          <label htmlFor="profile-name" className="block text-sm font-semibold mb-1">
            Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={profile.name}
            onChange={(e) => onUpdateField("name", e.target.value)}
            maxLength={50}
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-xl"
          />
        </div>

        {/* Bio */}
        <div className="mb-4">
          <label htmlFor="profile-bio" className="block text-sm font-semibold mb-1">
            Bio
          </label>
          <textarea
            id="profile-bio"
            value={profile.bio}
            onChange={(e) => onUpdateField("bio", e.target.value)}
            maxLength={200}
            rows={4}
            placeholder="Tell us about yourself"
            className="w-full px-4 py-2 border rounded-xl resize-none"
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            className="px-4 py-2 rounded-xl bg-gray-200"
            onClick={onClose}
            aria-label="Cancel editing profile"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
