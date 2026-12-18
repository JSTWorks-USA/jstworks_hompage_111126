"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/language";
import { cn } from "@/lib/utils";

/**
 * YouTube 영상 한 편. 처음에는 썸네일과 재생 버튼만 보여 주고(페이지가 가볍게 열림),
 * 누르면 그 자리에서 YouTube 플레이어가 열려 바로 재생됩니다.
 * 플레이어는 youtube-nocookie.com 주소를 써서 재생하기 전에는 YouTube 쿠키를 남기지 않습니다.
 * shape: "video" 는 가로 16:9, "short" 는 세로 9:16(쇼츠).
 */
export function YouTubeVideo({
  id,
  title,
  shape,
  sizes,
}: {
  id: string;
  title: string;
  shape: "video" | "short";
  sizes: string;
}) {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  const short = shape === "short";
  // 쇼츠는 세로 썸네일(oar2, 1080×1920), 영상은 가로 큰 썸네일(maxresdefault, 1280×720)
  const thumb = `https://i.ytimg.com/vi/${id}/${short ? "oar2" : "maxresdefault"}.jpg`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-night",
        short ? "aspect-[9/16]" : "aspect-video",
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <Button
          variant="media"
          size="fill"
          onClick={() => setPlaying(true)}
          aria-label={`${t("재생")}: ${title}`}
          className="cursor-pointer"
        >
          <Image
            src={thumb}
            alt=""
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
          />
          {/* 가운데 재생 버튼 */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white transition-colors group-hover:bg-[#ff0033]",
              short ? "size-11" : "size-14 md:size-16",
            )}
          >
            <svg viewBox="0 0 24 24" className={short ? "ml-0.5 size-5" : "ml-1 size-7"} fill="currentColor">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          </span>
        </Button>
      )}
    </div>
  );
}
