import { LocalizedImage } from "@/components/localized";
import type { NewsItem } from "@/content/site";

/**
 * 글 보기 대표 사진: 가운데 대표 사진(인정서 등) + 양옆에 기울인 사진 2장.
 *   왼쪽 사진: 왼쪽으로 20도, 오른쪽 사진: 오른쪽으로 30도 기울이고, 대표 사진보다 조금 작게(가로 약 85%) 뒤에 겹쳐 놓습니다.
 * 720×480 칸을 기준으로 자리를 퍼센트로 잡아, 화면이 좁아지면 세 장이 같은 비율로 함께 작아집니다.
 * 사진 비율은 모두 인정서와 같은 세로형(283:400)입니다.
 */
export function CoverFan({
  cover,
}: {
  cover: NonNullable<NewsItem["cover"]> & { sides: NonNullable<NonNullable<NewsItem["cover"]>["sides"]> };
}) {
  const [left, right] = cover.sides;
  const card = "absolute aspect-[283/400] overflow-hidden rounded-lg bg-background shadow-lg ring-1 ring-black/5";
  return (
    <div className="relative mx-auto aspect-[3/2] w-full max-w-[45rem]">
      {/* 왼쪽 사진(뒤): 왼쪽으로 20도 */}
      <div className={`${card} top-[25%] left-[0.3%] w-[30%] -rotate-10`}>
        <LocalizedImage
          src={left.src}
          alt={left.alt}
          fill
          sizes="(min-width: 800px) 240px, 34vw"
          className="object-cover"
        />
      </div>
      {/* 오른쪽 사진(뒤): 오른쪽으로 30도 */}
      <div className={`${card} top-[25%] left-[70%] w-[30%] rotate-10`}>
        <LocalizedImage
          src={right.src}
          alt={right.alt}
          fill
          sizes="(min-width: 800px) 240px, 34vw"
          className="object-cover"
        />
      </div>
      {/* 가운데 대표 사진(앞) */}
      <div className={`${card} top-[8.3%] left-[30.35%] z-10 w-[39.3%]`}>
        <LocalizedImage
          src={cover.src}
          alt={cover.alt}
          fill
          preload
          sizes="(min-width: 800px) 283px, 40vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}
