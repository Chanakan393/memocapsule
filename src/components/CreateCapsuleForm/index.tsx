// src/components/CreateCapsuleForm/index.tsx

"use client";
import React, { useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast, { Toaster } from "react-hot-toast";
import { Loader2, Send, Image as ImgIcon } from "lucide-react";
import CapsuleToolbar from "./CapsuleToolbar";
import { CapsuleType, moodOptions } from "@/utils/capsuleUtils";
import Image from "next/image";
import { useCapsuleStore } from "@/store/capsuleStore";
import { Dialog, Transition } from "@headlessui/react";

const capsuleSchema = z.object({
  title: z.string().nonempty("Please enter the capsule title."),
  content: z.string().nonempty("Please write a message to your future self."),
  openDate: z
    .string()
    .refine(
      (val) => typeof window === "undefined" || new Date(val) > new Date(),
      "The date and time must be in the future."
    ),
});

type CapsuleFormValues = z.infer<typeof capsuleSchema>;

interface CreateCapsuleFormProps {
  show: boolean;
  onClose: () => void;
}

export default function CreateCapsuleForm({ show, onClose }: CreateCapsuleFormProps) {
  const addCapsule = useCapsuleStore((state) => state.addCapsule);
  const [isPrivate, setIsPrivate] = useState(true);
  const [mood, setMood] = useState<string>(moodOptions[0].name);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CapsuleFormValues>({
    resolver: zodResolver(capsuleSchema),
  });

  const onSubmit = (data: CapsuleFormValues) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const moodObject = moodOptions.find((m) => m.name === mood) || moodOptions[0];
      const imageSrc = imageFile ? URL.createObjectURL(imageFile) : `https://picsum.photos/seed/${Date.now()}/600/400`;
      const newCapsule: CapsuleType = {
        id: Date.now(),
        title: data.title,
        creator: "You",
        creatorAvatar: "https://i.pravatar.cc/150?img=68",
        imageSrc,
        mood: moodObject,
        targetDate: new Date(data.openDate),
        views: 0,
        bookmarked: false,
      };
      addCapsule(newCapsule);
      toast.success("Your Time Capsule has been created!");
      reset();
      setMood(moodOptions[0].name);
      setIsPrivate(true);
      setImageFile(null);
      onClose?.();
    }, 1000);
  };

  return (
    <Transition appear show={show} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 flex items-center justify-center"
        onClose={onClose}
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
          <Dialog.Panel className="w-full max-w-lg sm:max-w-xl bg-white dark:bg-gray-900 rounded-2xl shadow-xl relative p-6">
            <Toaster position="top-center" />
            <h2 className="text-xl font-semibold text-center mb-4 text-gray-800 dark:text-gray-100">
              What&apos;s happening?
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
              <input {...register("title")} placeholder="Capsule title..." className="w-full p-2 border-b border-gray-300 dark:border-gray-700 bg-transparent rounded-md" />
              {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}

              <textarea {...register("content")} rows={3} placeholder="Write your message..." className="w-full p-2 border-b border-gray-300 dark:border-gray-700 bg-transparent rounded-md resize-none" />
              {errors.content && <p className="text-xs text-red-500">{errors.content.message}</p>}

              <CapsuleToolbar isPrivate={isPrivate} onPrivacyToggle={setIsPrivate} />

              <div className="flex flex-wrap gap-2 mt-2">
                {moodOptions.map((m) => (
                  <button key={m.name} type="button" onClick={() => setMood(m.name)}
                    className={`px-3 py-2 rounded-md font-semibold text-sm ${mood === m.name ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"}`}>
                    {m.emoji} {m.name}
                  </button>
                ))}
              </div>

              <input {...register("openDate")} type="datetime-local" className="w-full p-2 border rounded-md bg-transparent mt-2" />
              {errors.openDate && <p className="text-xs text-red-500">{errors.openDate.message}</p>}

              <div className="mt-2 flex items-center gap-4">
                <label htmlFor="capsule-image" className="flex items-center justify-center w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer">
                  <ImgIcon className="w-6 h-6 text-gray-500 hover:text-blue-600" />
                  <span className="sr-only">Attach an image</span>
                </label>
                <input id="capsule-image" type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                {imageFile && (
                  <div className="w-32 h-32 relative rounded-md overflow-hidden">
                    <Image src={URL.createObjectURL(imageFile)} alt="Preview" fill style={{ objectFit: "cover" }} />
                  </div>
                )}
              </div>

              <button type="submit" className="w-full flex justify-center items-center gap-2 px-4 py-2 rounded-xl bg-black text-white font-semibold mt-4">
                {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <Send className="w-5 h-5" />}
                Create Capsule
              </button>
            </form>
          </Dialog.Panel>
        </Transition.Child>
      </Dialog>
    </Transition>
  );
}
