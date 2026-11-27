import type { Metadata } from "next";
import { HeroNightSky } from "@/components/home/hero-night-sky";
import { HistoryRoots } from "@/components/home/history-roots";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { LocalizedImage, Region } from "@/components/localized";
import { Container, Placeholder } from "@/components/site-ui";
import { IP_ITEMS } from "@/content/site";
import { T } from "@/lib/i18n";
import { PAGE_SEO } from "@/lib/seo";

// 첫 화면: 제목은 레이아웃의 HOME_TITLE 을 그대로 씁니다.
export const metadata: Metadata = {
  description: PAGE_SEO.about.description,
  // RSS(보도·소식)도 알려 둡니다. 네이버 서치어드바이저 등이 /rss.xml 을 찾습니다
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
};

export default function AboutPage() {
  return (
    <>
      <HeroNightSky />

      <HistoryRoots />

      {/* Patents & Trademarks */}
      <Region id="patents" label="특허, 상표권, 인증">
        <Container className="flex flex-col gap-[var(--layout-section-gap)] py-(--section-pad)">
          <SectionHeader title="Patents & Trademarks" description="특허와 상표권, 인증" />
          {/* 휴대폰 두 칸, 태블릿 세 칸, 넓은 화면 다섯 칸 */}
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-5">
            {IP_ITEMS.map((ip) => (
              <li key={ip.title}>
                <Card className="flex h-full flex-col overflow-hidden">
                  {/* 특허증·인증서 (A4 비율, 저해상도 이미지) */}
                  <div className="bg-muted p-3">
                    {ip.image ? (
                      <div className="relative aspect-[210/297] overflow-hidden bg-background shadow-sm">
                        <LocalizedImage
                          src={ip.image}
                          alt={ip.document.replace(" 이미지 자리", "")}
                          fill
                          sizes="(min-width: 1600px) 300px, (min-width: 1024px) 19vw, (min-width: 768px) 30vw, 45vw"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <Placeholder
                        caption={ip.document}
                        icon={ip.status !== "planned"}
                        className="aspect-[210/297] bg-background shadow-sm"
                      />
                    )}
                  </div>
                  {/* 이름(왼쪽)과 날짜(오른쪽)를 한 줄에. 카드가 좁아 한 줄에 다 안 들어가면 날짜가 다음 줄 오른쪽으로 내려갑니다 */}
                  <CardHeader className="flex-row flex-wrap items-baseline justify-between gap-x-2 gap-y-1 space-y-0 p-3 md:p-4">
                    <CardTitle className="text-[0.9375rem] leading-snug font-semibold break-keep">
                      <T>{ip.title}</T>
                    </CardTitle>
                    <CardDescription className="ml-auto text-sm tabular-nums">{ip.date}</CardDescription>
                  </CardHeader>
                  {ip.note?.some(Boolean) && (
                    <CardContent className="p-3 pt-0 md:p-4 md:pt-0">
                      <p className="m-0 text-xs leading-relaxed text-muted-foreground tabular-nums">
                        {ip.note.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </CardContent>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Region>
    </>
  );
}
