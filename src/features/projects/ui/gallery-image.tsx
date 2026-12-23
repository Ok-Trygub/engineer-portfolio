'use client';

import { useId, useRef } from 'react';
import Image from 'next/image';
import type { ProjectImage } from '../config/project.types';

type GalleryImageProps = {
  image: ProjectImage;
};

export function GalleryImage({ image }: GalleryImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className="focus-ring block w-full overflow-hidden rounded-plate"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="h-auto w-full object-cover"
        />
        <span className="sr-only">Open a larger preview</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(72rem,calc(100%-2rem))] max-w-[calc(100%-2rem)] overflow-auto border-0 bg-transparent p-0 backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="overflow-hidden rounded-plate bg-canvas">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p id={titleId} className="truncate text-sm text-text-muted">
              {image.alt}
            </p>
            <button
              type="button"
              className="focus-ring shrink-0 text-sm font-medium text-text"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes="90vw"
            className="h-auto max-h-[calc(100dvh-6rem)] w-full object-contain"
          />
        </div>
      </dialog>
    </>
  );
}
