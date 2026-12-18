import { ArrowUpRightIcon } from "@/components/icons";
import { LocalizedImage } from "@/components/localized";
import { Badge } from "@/components/ui/badge";
import type { NewsItem } from "@/content/site";
import { NEWS_BODY_EN, NEWS_SUMMARY_EN } from "@/content/en";
import { T, keepWords } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ArticleBody, readArticleMarkdown } from "./article-body";
import { CoverFan } from "./cover-fan";
import { NewsCover } from "./news-cover";
import { ShareButton } from "./share-button";

/**
 * 글 한 편의 내용: 출처, 종류·날짜·공유하기, 제목, 대표 이미지, 본문, 원문 링크.
 * 전체 페이지(/media/번호)와 목록 위에 뜨는 창(모달)이 같이 씁니다.
 * heading: 전체 페이지에서는 h1, 창 안에서는 h2
 */
export function ArticleContent({ item, heading = "h1" }: { item: NewsItem; heading?: "h1" | "h2" }) {
  const Title = heading;
  // 본문 마크다운(src/content/news/<slug>.md)이 있으면 블로그 본문으로, 없으면 body 단락으로 보여 줍니다.
  const markdown = readArticleMarkdown(item.slug);
  // 영어 본문(<slug>.en.md 또는 en.ts 의 NEWS_BODY_EN)이 있는 글은 영문 화면에서 한국어 본문 대신
  // 영어 본문을 보여 줍니다(요약·"한국어로만" 안내 없음)
  const markdownEn = readArticleMarkdown(item.slug, "en");
  const bodyEn = NEWS_BODY_EN[item.id];
  const hasEnglish = Boolean(markdownEn || bodyEn);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <p className="m-0 text-sm font-medium text-foreground">
          <T>{item.source}</T>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.8125rem] text-muted-foreground">
            <Badge variant={item.kind === "보도" ? "primary" : "outline"} size="default">
              <T>{item.kind}</T>
            </Badge>
            <span className="tabular-nums">{item.date}</span>
          </div>
          <ShareButton id={item.id} className="-mr-3" />
        </div>
        <Title className="m-0 text-[1.375rem] leading-snug font-bold tracking-[-0.01em] break-keep">
          <T>{item.title}</T>
        </Title>
      </header>

      {/* 사진은 원래 크기 기준으로 보여 줍니다: 글 폭보다 크면 폭에 맞춰 줄이고, 작으면 늘리지 않습니다.
          로고를 얹는 사진(cover.logo)은 로고 위치를 지키려고 칸 비율을 사진 비율에 맞춰 둡니다. */}
      {item.cover &&
        (item.cover.sides ? (
          // 대표 사진 양옆에 기울인 사진 2장(기업부설연구소 소식 등)
          <CoverFan cover={{ ...item.cover, sides: item.cover.sides }} />
        ) : item.cover.logo ? (
          <NewsCover
            item={item}
            eager
            sizes="(min-width: 800px) 720px, 100vw"
            className="w-full rounded-lg"
            style={{ aspectRatio: `${item.cover.width} / ${item.cover.height}` }}
          />
        ) : (
          <LocalizedImage
            src={item.cover.src}
            alt={item.cover.alt}
            width={item.cover.width}
            height={item.cover.height}
            loading="eager"
            sizes={`(min-width: 800px) ${Math.min(item.cover.width, 720)}px, 100vw`}
            className={cn("block h-auto max-w-full rounded-lg", item.cover.align === "center" && "mx-auto")}
          />
        ))}

      {/* 영어(EN) 화면: 본문은 한국어로만 있어, 영어 요약과 안내를 본문 위에 둡니다 */}
      {!hasEnglish && NEWS_SUMMARY_EN[item.id] && (
        <div data-l="en" lang="en" className="flex flex-col gap-3 rounded-xl bg-secondary px-5 py-4">
          <p className="m-0 text-[0.9375rem] leading-[1.75]">{keepWords(NEWS_SUMMARY_EN[item.id])}</p>
          <p className="m-0 type-meta text-muted-foreground">The full article below is available in Korean only.</p>
        </div>
      )}

      {markdown ? (
        <div data-l={hasEnglish ? "ko" : undefined}>
          <ArticleBody markdown={markdown} />
        </div>
      ) : (
        <div data-l={hasEnglish ? "ko" : undefined} className="flex flex-col gap-5 text-[0.9375rem] leading-[1.75] break-keep">
          {item.body.map((paragraph) => (
            <p key={paragraph} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {markdownEn ? (
        <div data-l="en" lang="en">
          <ArticleBody markdown={markdownEn} />
        </div>
      ) : bodyEn && (
        <div data-l="en" lang="en" className="flex flex-col gap-5 text-[0.9375rem] leading-[1.75]">
          {bodyEn.map((paragraph) => (
            <p key={paragraph} className="m-0">
              {keepWords(paragraph)}
            </p>
          ))}
        </div>
      )}

      {/* 보도 글: 본문 끝에 출처를 남깁니다. 원문 링크가 있으면 출처 이름을 누르면 기사 원문이 새 창에서 열립니다 */}
      {item.kind === "보도" && (
        <p className="m-0 border-t border-border pt-5 type-meta text-muted-foreground">
          <T>출처:</T>{" "}
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:text-primary"
            >
              <T>{item.source}</T>
              <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              <span className="sr-only">
                <T>(새 창에서 열림)</T>
              </span>
            </a>
          ) : (
            <T>{item.source}</T>
          )}
        </p>
      )}
    </div>
  );
}
