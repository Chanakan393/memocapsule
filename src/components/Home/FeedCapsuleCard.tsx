// src/components/Home/FeedCapsuleCard.tsx

"use client";
import React, { useState, useEffect, RefObject, useRef, Fragment } from "react";
import Image from "next/image";
import {
  Eye,
  Bookmark,
  Share2,
  MessageCircle,
  MoreHorizontal,
  Lock,
  Unlock,
  Trash2,
  Clock,
} from "lucide-react";
import { CapsuleType, formatViews } from "@/utils/capsuleUtils";
import CommentBox from "./CommentBox";
import CommentList, { CommentType as CommentItemType } from "./CommentList";
import ProfileAvatar from "../Avatar";
import { useCapsule } from "@/context/CapsuleContext";
import { Dialog, Transition } from "@headlessui/react";

interface Props {
  capsule: CapsuleType;
  onBookmark?: (capsule: CapsuleType) => void;
  onShare?: (
    capsule: CapsuleType,
    ref: RefObject<HTMLButtonElement | null>
  ) => void;
  size?: "small" | "large";
  shareRef?: RefObject<HTMLButtonElement | null>;
  onDelete?: (id: number) => void;
  onTogglePrivacy?: (id: number) => void;
}

const FeedCapsuleCard: React.FC<Props> = ({
  capsule,
  onBookmark,
  onShare,
  size = "large",
  shareRef,
  onDelete,
  onTogglePrivacy,
}) => {
  const [countdown, setCountdown] = useState("");
  const [comments, setComments] = useState<CommentItemType[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);
  const [modalCountdown, setModalCountdown] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const { toggleBookmark: contextToggleBookmark } = useCapsule();

  const isOwn = capsule.creator === "You";
  const isSmall = size === "small";
  const cardWidth = isSmall ? "min-w-full sm:min-w-[200px]" : "min-w-full";
  const titleSize = isSmall ? "text-base" : "text-lg";
  const avatarSize = isSmall ? 24 : 32;
  const iconSize = isSmall ? 5 : 6;
  const avatarUrl =
    capsule.creatorAvatar ||
    `https://i.pravatar.cc/150?img=${((capsule.id * 13) % 70) + 1}`;

  // Countdown card
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const targetDate = new Date(capsule.targetDate);
      const diff = targetDate.getTime() - now.getTime();
      if (diff <= 0) setCountdown("Opened!");
      else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setCountdown(`${d}d ${h}h ${m}m ${s}s`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [capsule.targetDate]);

  // Countdown modal
  useEffect(() => {
    if (!modalOpen) return;
    const interval = setInterval(() => {
      const now = new Date();
      const targetDate = new Date(capsule.targetDate);
      const diff = targetDate.getTime() - now.getTime();
      if (diff <= 0) setModalCountdown("Opened!");
      else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setModalCountdown(`${d}d ${h}h ${m}m ${s}s`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [modalOpen, capsule.targetDate]);

  // Click outside menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const handleAddComment = (text: string) => {
    const avatar = `https://i.pravatar.cc/150?img=${(Date.now() % 70) + 1}`;
    setComments((prev) => [
      ...prev,
      { id: Date.now(), user: "GuestUser", avatar, text, replies: [] },
    ]);
  };

  const handleAddReply = (parentId: number, text: string) => {
    const avatar = `https://i.pravatar.cc/150?img=${(Date.now() % 70) + 1}`;
    setComments((prev) =>
      prev.map((c) =>
        c.id === parentId
          ? {
              ...c,
              replies: [
                ...c.replies,
                {
                  id: Date.now(),
                  user: "GuestUser",
                  avatar,
                  text,
                  replies: [],
                },
              ],
            }
          : c
      )
    );
  };

  const handleBookmarkClick = () => {
    if (onBookmark) onBookmark(capsule);
    else contextToggleBookmark(capsule);
  };

  const handleShareClick = () =>
    onShare && onShare(capsule, shareRef ?? React.createRef());

  const handleCardClick = () => {
    if (!isOwn) return;
    const now = new Date();
    const targetDate = new Date(capsule.targetDate);

    if (now < targetDate) {
      // ยังไม่เปิด
      setModalContent(
        <div className="p-4 text-center flex flex-col items-center gap-2">
          <Clock className="w-10 h-10 text-gray-400" />
          <h2 className="text-lg font-bold">Not yet opened!</h2>
          <p className="text-gray-500">
            Hang tight, your capsule will open in a while
          </p>
          <span className="text-gray-600 font-medium mt-2">
            {modalCountdown}
          </span>
        </div>
      );
    } else {
      // เปิดแล้ว -> image ใหญ่เต็ม modal, ไม่มี animation
      setModalContent(
        <div className="flex flex-col items-center gap-4 w-full">
          {capsule.imageSrc && (
            <div className="w-full aspect-video relative">
              <Image
                src={capsule.imageSrc}
                alt={capsule.title}
                fill
                className="object-cover rounded-xl"
              />
            </div>
          )}
          <h2 className="text-2xl font-bold text-center">{capsule.title}</h2>
          <p className="text-gray-700 text-center">{capsule.content}</p>
          <div className="flex items-center gap-2 text-gray-600 font-medium">
            <Clock className="w-5 h-5" /> {modalCountdown}
          </div>
        </div>
      );
    }

    setModalOpen(true);
  };

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col relative ${cardWidth} transition-all cursor-pointer`}
      >
        {/* Image */}
        <div className="relative w-full aspect-video bg-gray-100">
          {capsule.imageSrc ? (
            <Image
              src={capsule.imageSrc}
              alt={capsule.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-gray-400">
              <span>No Image</span>
            </div>
          )}

          {/* Privacy Icon Top-Left */}
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-md">
            {capsule.isPrivate ? (
              <Lock className="w-4 h-4 text-gray-700" />
            ) : (
              <Unlock className="w-4 h-4 text-gray-700" />
            )}
            <span className="text-xs font-medium text-gray-700">
              {capsule.isPrivate ? "Private" : "Public"}
            </span>
          </div>

          {/* Menu Top-Right */}
          {isOwn && (
            <div ref={menuRef} className="absolute top-2 right-2 z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen((s) => !s);
                }}
                className="bg-white/90 p-2 rounded-full shadow-sm"
                aria-label="Open menu"
                title="Open menu"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="mt-2 w-44 bg-white shadow-lg right-0 origin-top-right absolute z-30 flex flex-col border border-gray-200 rounded-xl transition-all duration-200 hover:rounded-2xl">
                    <button
                      onClick={() => {
                        onTogglePrivacy?.(capsule.id);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 flex items-center gap-2 hover:bg-gray-100 rounded-t-xl transition-all duration-200"
                      aria-label={capsule.isPrivate ? "Make Public" : "Make Private"}
                      title={capsule.isPrivate ? "Make Public" : "Make Private"}
                    >
                      {capsule.isPrivate ? (
                        <Unlock className="w-4 h-4" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                      <span>
                        {capsule.isPrivate ? "Make Public" : "Make Private"}
                      </span>
                    </button>

                    <hr className="border-t border-gray-200 my-1 w-full" />

                    <button
                      onClick={() => {
                        onDelete?.(capsule.id);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 flex items-center gap-2 text-red-600 hover:bg-gray-100 rounded-b-xl transition-all duration-200"
                      aria-label="Delete capsule"
                      title="Delete capsule"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-3 flex flex-col gap-2">
          <h3
            className={`${titleSize} font-bold text-gray-900 line-clamp-1 ${
              capsule.crossed ? "line-through opacity-60" : ""
            }`}
          >
            {capsule.title}
          </h3>

          <div className="flex items-center gap-2 mt-1">
            <ProfileAvatar src={avatarUrl} size={avatarSize} />
            <span className="text-xs text-gray-700">@{capsule.creator}</span>
          </div>

          <div className="flex items-center justify-between border-t pt-2 border-gray-100 text-xs text-gray-500 mt-1">
            <span className="font-semibold text-blue-600">{countdown}</span>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center mt-2">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Eye className={`h-${iconSize} w-${iconSize}`} />{" "}
              {formatViews(capsule.views)}
            </span>

            <div className="flex gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleBookmarkClick();
                }}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:bg-blue-100 active:scale-110"
                aria-label="Bookmark capsule"
                title="Bookmark capsule"
              >
                <Bookmark
                  className={`h-6 w-6 transition-colors duration-200 ${
                    capsule.bookmarked ? "text-blue-500" : "text-gray-400"
                  }`}
                />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleShareClick();
                }}
                ref={shareRef ?? undefined}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:bg-blue-100 active:scale-110"
                aria-label="Share capsule"
                title="Share capsule"
              >
                <Share2
                  className={`h-${iconSize} w-${iconSize} text-gray-400`}
                />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowComments((prev) => !prev);
                }}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:bg-blue-100 active:scale-110 relative"
                aria-label="Show comments"
                title="Show comments"
              >
                <MessageCircle
                  className={`h-${iconSize} w-${iconSize} text-gray-400`}
                />
                <span className="absolute -right-1 -top-1 text-xs text-gray-500">
                  {comments.length}
                </span>
              </button>
            </div>
          </div>

          {/* Comments */}
          {showComments && (
            <div className="mt-3 border-t border-gray-100 pt-2">
              <CommentBox onAddComment={handleAddComment} />
              <CommentList comments={comments} onAddReply={handleAddReply} />
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <Transition appear show={modalOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClose={() => setModalOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="bg-white rounded-2xl p-6 z-50 w-[95%] max-w-lg shadow-xl transform transition-all flex flex-col items-center">
              {modalContent}
              <button
                className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
};

export default FeedCapsuleCard;
