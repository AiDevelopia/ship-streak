"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Pencil } from "lucide-react";

type ProfileAvatarProps = {
  name: string;
};

export default function ProfileAvatar({ name }: ProfileAvatarProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  }

  return (
    <div className="group relative size-20 shrink-0 sm:size-24">
      <div className="relative size-full overflow-hidden rounded-full bg-green ring-2 ring-ink/10">
        {preview ? (
          <Image
            src={preview}
            alt={`${name}'s profile picture`}
            fill
            unoptimized
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div
            className="flex size-full items-center justify-center text-3xl font-bold text-white sm:text-4xl"
            aria-label={`${name}'s avatar`}
          >
            {name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <label
        htmlFor="profile-image-upload"
        title="Change profile picture"
        className="absolute bottom-0 right-0 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-sky"
      >
        <Pencil className="size-4" />
        <span className="sr-only">Change profile picture</span>
      </label>

      <input
        id="profile-image-upload"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        onChange={handleImageChange}
      />
    </div>
  );
}
