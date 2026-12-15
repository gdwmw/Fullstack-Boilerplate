"use client";

import { User, X } from "lucide-react";
import Image from "next/image";
import { FC, ReactElement } from "react";
import { createPortal } from "react-dom";

import { ExampleA } from "@/src/components/elements/example/A/ExampleA";
import { useModal } from "@/src/hooks/useModal";
import { twm } from "@/src/libs/twm";

// ------------------------------------------------------------------

export const AVATAR_SIZE_OPTIONS = ["xl", "lg", "md", "sm"] as const;
export type TAvatarSize = (typeof AVATAR_SIZE_OPTIONS)[number];

// ------------------------------------------------------------------

interface IAvatarPreview {
  onClose: () => void;
  src: string;
}

const AvatarPreview: FC<IAvatarPreview> = (props): ReactElement =>
  createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={props.onClose}>
      <ExampleA className="absolute top-4 right-4" color="blue" onClick={props.onClose} size="sm" title="Close" variant="ghost">
        <X size={20} />
      </ExampleA>

      <div className="relative h-[80dvh] w-[90vw] max-w-7xl" onClick={(e) => e.stopPropagation()}>
        <Image alt="Profile Image" className="object-contain" fill src={props.src} unoptimized />
      </div>
    </div>,
    document.body,
  );

// ------------------------------------------------------------------

export interface IAvatar {
  className?: string;
  iconSize?: number;
  placeholder?: null | string;
  previewSrc?: string;
  size?: TAvatarSize;
  src: string;
}

export const Avatar: FC<IAvatar> = (props): ReactElement => {
  const { close, isOpen, open } = useModal();

  const getSize = () => {
    switch (props.size) {
      case "lg":
        return { container: "min-h-16 min-w-16", icon: 32 };
      case "md":
        return { container: "min-h-14 min-w-14", icon: 28 };
      case "sm":
        return { container: "min-h-12 min-w-12", icon: 24 };
      default:
        return { container: "min-h-12 min-w-12", icon: 24 };
    }
  };

  const { container, icon } = getSize();

  const avatar = props.src ? (
    <div
      className={twm(
        `
          relative aspect-square size-fit overflow-hidden rounded-full border border-gray-400 bg-gray-200
          dark:border-gray-200 dark:bg-gray-700
        `,
        container,
        props.className,
      )}
    >
      <Image
        alt="Profile Image"
        blurDataURL={props.placeholder ?? ""}
        className="object-cover"
        fill
        placeholder={props.placeholder ? "blur" : "empty"}
        src={props.src}
        unoptimized
      />
    </div>
  ) : (
    <div
      className={twm(
        `
          flex aspect-square size-fit items-center justify-center rounded-full border border-gray-400 bg-gray-200
          dark:border-gray-200 dark:bg-gray-700
        `,
        container,
        props.className,
      )}
    >
      <User
        className="
          text-gray-400
          dark:text-gray-200
        "
        size={props.iconSize ? props.iconSize : icon}
      />
    </div>
  );

  if (!props.previewSrc) {
    return avatar;
  }

  return (
    <>
      <button className="cursor-zoom-in" onClick={open} type="button">
        {avatar}
      </button>

      {isOpen && <AvatarPreview onClose={close} src={props.previewSrc} />}
    </>
  );
};
