import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/icons";
import { Region } from "@/components/localized";
import { Container } from "@/components/site-ui";
import { Button } from "@/components/ui/button";
import { K_GANADA_CHANNEL as CH } from "@/content/site";
import { Bi, T } from "@/lib/i18n";
import { YouTubeVideo } from "./youtube-video";

/**
 * Business > K-Content: K-GANADA 유튜브 채널을 채널 화면과 같은 짜임으로 보여 줍니다.
 *   1. 채널 정보: 원형 프로필 사진, 이름, @핸들 · 구독자 · 동영상 수, 소개, 구독하기
 *   2. 넓은 화면: 왼쪽 절반에 대표 동영상, 오른쪽 절반에 Shorts 6개(3개씩 2줄). 휴대폰은 동영상 아래 Shorts
 *      영상은 누르면 그 자리에서 재생됩니다.
 * 채널 정보와 영상 목록은 src/content/site.ts 의 K_GANADA_CHANNEL 에 있습니다.
 */
export function KContentSection() {
  const shorts = CH.shorts.slice(0, 6);
  return (
    <Region label="K-GANADA 유튜브 채널">
      <Container className="flex flex-col gap-8 pb-(--section-pad) md:gap-12 md:pb-16">
        {/* 1. 채널 정보 */}
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex items-center gap-4 md:gap-6">
            <Image
              src={CH.avatar.src}
              alt=""
              width={CH.avatar.width}
              height={CH.avatar.height}
              className="size-20 shrink-0 rounded-full md:size-32"
            />
            <div className="flex min-w-0 flex-col items-start gap-1.5 md:gap-2">
              <h2 className="m-0 text-2xl leading-tight font-bold tracking-tight md:text-4xl">
                {CH.name}
                {/* 상표 표시: 이름과 같은 색, 작은 윗첨자 */}
                <sup className="ml-0.5 align-super text-[0.45em] font-bold tracking-normal">TM</sup>
              </h2>
              <p className="m-0 text-sm text-muted-foreground tabular-nums md:text-[0.9375rem]">
                <span className="font-medium text-foreground">{CH.handle}</span>
                <span aria-hidden="true"> · </span>
                <Bi ko={`구독자 ${CH.subscribers}명`} en={`${CH.subscribers} subscribers`} />
                <span aria-hidden="true"> · </span>
                <Bi ko={`동영상 ${CH.videos}개`} en={`${CH.videos} videos`} />
              </p>
              <p lang="en" className="m-0 hidden text-[0.9375rem] text-muted-foreground md:block">
                {CH.description}
              </p>
              <Button asChild size="pill" className="mt-1 md:mt-2">
                <a href={`${CH.url}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
                  <T>구독하기</T>
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                  <span className="sr-only">
                    <T>(새 창에서 열림)</T>
                  </span>
                </a>
              </Button>
            </div>
          </div>
          {/* 휴대폰: 소개는 이름 줄 아래 따로 */}
          <p lang="en" className="m-0 -mt-1 text-sm text-muted-foreground md:hidden">
            {CH.description}
          </p>
        </div>

        {/* 2. 왼쪽 동영상 · 오른쪽 Shorts */}
        <div className="grid gap-10 border-t border-border pt-8 md:grid-cols-2 md:gap-8 md:pt-10 lg:gap-12">
          <section aria-labelledby="k-content-videos" className="flex flex-col gap-4">
            <h3 id="k-content-videos" className="m-0 flex min-h-11 items-center text-lg font-bold md:text-xl">
              <T>동영상</T>
            </h3>
            <YouTubeVideo
              id={CH.featured.id}
              title={CH.featured.title}
              shape="video"
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            />
            <div className="flex flex-col items-start gap-1">
              <p lang="en" className="m-0 text-base leading-snug font-semibold md:text-lg">
                {CH.featured.title}
              </p>
              <p className="m-0 text-sm text-muted-foreground tabular-nums">{CH.featured.date}</p>
              <a
                href={`https://www.youtube.com/watch?v=${CH.featured.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                <T>YouTube에서 보기</T>
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                <span className="sr-only">
                  <T>(새 창에서 열림)</T>
                </span>
              </a>
            </div>
          </section>

          <section aria-labelledby="k-content-shorts" className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <h3 id="k-content-shorts" className="m-0 text-lg font-bold md:text-xl">
                Shorts
              </h3>
              <a
                href={`${CH.url}/shorts`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <T>모두 보기</T>
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                <span className="sr-only">
                  <T>(새 창에서 열림)</T>
                </span>
              </a>
            </div>
            {/* 3개씩 2줄 */}
            <ul className="m-0 grid list-none grid-cols-3 gap-x-3 gap-y-5 p-0 lg:gap-x-4">
              {shorts.map((video) => (
                <li key={video.id} className="flex min-w-0 flex-col gap-2">
                  <YouTubeVideo
                    id={video.id}
                    title={video.title}
                    shape="short"
                    sizes="(min-width: 1280px) 190px, (min-width: 768px) 16vw, 32vw"
                  />
                  <p lang="en" className="m-0 line-clamp-2 text-xs leading-snug font-medium md:text-sm">
                    {video.title}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </Region>
  );
}
