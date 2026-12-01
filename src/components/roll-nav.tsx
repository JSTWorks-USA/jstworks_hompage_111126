"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./site-nav";

/**
 * Roll Links (designbookmark.com/motion#db-roll-links) 를 모바일 메뉴용으로 옮긴 부품.
 * 메뉴 이름의 글자마다 작은 북(드럼)이 있고, 같은 글자가 위아래로 두 번 적혀 있습니다.
 *
 * 마우스를 올리면(휴대폰은 손가락으로 누르면) 그 항목이
 *   - 글자 북이 왼쪽부터 하나씩 굴러 넘어가고
 *   - 글자가 브랜드 녹색이 되며
 *   - 나머지 항목은 회색으로 흐려집니다.
 * 마우스가 나가면 같은 순서로 다시 굴러 돌아옵니다. 아무것도 가리키지 않을 때는 움직이지 않습니다
 * (지금 보고 있는 페이지 항목만 녹색).
 * 키보드로 Tab 이동할 때도 초점이 간 항목이 같은 모양이 됩니다.
 *
 * 움직임은 원본과 같은 스프링 물리입니다(원본 motion.js 그대로):
 *   글자마다 stiffness 380, damping 24 스프링, 다음 글자는 0.03초 늦게 출발,
 *   한 프레임을 4번 나눠 계산하고 한 프레임은 최대 1/30초로 셉니다.
 * 움직임 줄이기 설정이면 굴리지 않습니다(색만 바뀜).
 */

/** 글자 스프링: stiffness, damping (원본 S(0, 380, 24)) */
const ROLL_SPRING = { k: 380, c: 24 };
/** 다음 글자가 출발하기까지(초) */
const STAGGER = 0.03;

type Spring = { x: number; v: number; t: number };
type Engine = { roll: (i: number) => void; unroll: (i: number) => void };

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

export function RollNav({
  pathname,
  reduceMotion,
  onNavigate,
}: {
  pathname: string;
  reduceMotion: boolean;
  onNavigate: () => void;
}) {
  // 지금 가리키고 있는(굴러가 있는) 항목: 녹색, 나머지는 흐리게
  const [onIndex, setOnIndex] = useState<number | null>(null);
  const engine = useRef<Engine | null>(null);
  const letterEls = useRef<(HTMLSpanElement | null)[][]>(NAV_ITEMS.map(() => []));

  useEffect(() => {
    const links = NAV_ITEMS.map((item) => ({
      on: false,
      springs: [...item.label].map((): Spring => ({ x: 0, v: 0, t: 0 })),
    }));
    // 시뮬레이션 시간으로 세는 타이머(원본 Motion.after): 글자마다 조금씩 늦게 출발시킵니다
    const timers: { t: number; fn: () => void }[] = [];
    const after = (sec: number, fn: () => void) => timers.push({ t: sec, fn });

    const frame = (dt: number) => {
      for (let i = timers.length - 1; i >= 0; i--) {
        if ((timers[i].t -= dt) <= 0) timers.splice(i, 1)[0].fn();
      }
      const sub = 4;
      const h = dt / sub;
      for (const link of links) {
        for (const s of link.springs) {
          if (reduceMotion) {
            s.x = s.t;
            s.v = 0;
            continue;
          }
          for (let n = 0; n < sub; n++) {
            const a = -ROLL_SPRING.k * (s.x - s.t) - ROLL_SPRING.c * s.v;
            s.v += a * h;
            s.x += s.v * h;
          }
        }
      }
    };
    const render = () => {
      links.forEach((link, i) =>
        link.springs.forEach((s, k) => {
          const el = letterEls.current[i][k];
          if (el) el.style.transform = `translateY(${(-s.x * 50).toFixed(2)}%)`;
        }),
      );
    };
    // 움직일 것이 있을 때만 화면을 다시 그립니다(다 멈추면 쉼)
    const settled = () =>
      timers.length === 0 &&
      links.every((link) => link.springs.every((s) => Math.abs(s.x - s.t) < 0.0005 && Math.abs(s.v) < 0.001));
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      frame(Math.min((now - last) / 1000, 1 / 30));
      last = now;
      render();
      if (settled()) {
        links.forEach((link) => link.springs.forEach((s) => ((s.x = s.t), (s.v = 0))));
        render();
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      const i = links.findIndex((link) => link.on);
      setOnIndex(i < 0 ? null : i);
    };
    const unroll = (i: number) => {
      const link = links[i];
      if (!link.on) return;
      link.on = false;
      sync();
      link.springs.forEach((s, k) =>
        after(k * STAGGER, () => {
          if (!link.on) s.t = 0;
        }),
      );
      kick();
    };
    const roll = (i: number) => {
      links.forEach((link, j) => j !== i && unroll(j));
      const link = links[i];
      if (link.on) return;
      link.on = true;
      sync();
      link.springs.forEach((s, k) =>
        after(k * STAGGER, () => {
          if (link.on) s.t = 1;
        }),
      );
      kick();
    };
    engine.current = { roll, unroll };
    return () => {
      cancelAnimationFrame(raf);
      engine.current = null;
    };
  }, [reduceMotion]);

  // 키보드로 옮겨 온 초점일 때만 굴립니다. 메뉴를 열 때 첫 항목에 자동으로 주는 초점에는 굴리지 않습니다
  const onFocus = (i: number) => (event: FocusEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.matches(":focus-visible")) engine.current?.roll(i);
  };

  return (
    <ul className="m-0 flex list-none flex-col items-center gap-2 p-0">
      {NAV_ITEMS.map((item, i) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <motion.li
            key={item.href}
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: reduceMotion ? 0 : 0.12 + i * 0.05, ease: EASE_OUT }}
          >
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              onPointerEnter={() => engine.current?.roll(i)}
              onPointerLeave={() => engine.current?.unroll(i)}
              onFocus={onFocus(i)}
              onBlur={() => engine.current?.unroll(i)}
              className={cn(
                "inline-flex min-h-14 items-center px-6 text-[2rem] leading-none font-bold tracking-tight no-underline transition-colors duration-200 ease-out",
                onIndex === i
                  ? // 가리킨 항목: 녹색
                    "text-primary"
                  : onIndex !== null
                    ? // 다른 항목을 가리키는 동안: 흐리게
                      "text-muted-foreground"
                    : // 아무것도 가리키지 않을 때: 지금 페이지만 녹색
                      active
                      ? "text-primary"
                      : "text-foreground",
              )}
            >
              <span className="sr-only">{item.label}</span>
              <span aria-hidden="true" className="flex">
                {[...item.label].map((char, k) => (
                  <span key={k} className="inline-block h-[1.1em] overflow-hidden leading-[1.1] whitespace-pre">
                    <span
                      ref={(el) => {
                        letterEls.current[i][k] = el;
                      }}
                      className="flex flex-col will-change-transform"
                    >
                      <span className="h-[1.1em]">{char}</span>
                      <span className="h-[1.1em]">{char}</span>
                    </span>
                  </span>
                ))}
              </span>
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}
