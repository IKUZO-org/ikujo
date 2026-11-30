"use client";
// 그래픽 영역에 넣는 정지 그림 (ART.md §7, #158, #159). 그림 가장자리와 남는 곳이 모두 #0B0B0B 라 띠가 보이지 않는다.
// 못 불러오면 검정으로 비워 둔다 (PRD §24).
// fit: 기본은 전체가 보이게(contain, 속보, 유령). 라운드 배경과 배정 대기는 라운드 영상처럼 꽉 채운다(cover, #143)
import Image from "next/image";
import { useState } from "react";

export function GameImage({
  src,
  fit = "contain",
  position,
}: {
  src: string;
  fit?: "contain" | "cover";
  /** fit="cover" 일 때 그림의 어느 부분을 남길지 (CSS object-position). 주지 않으면 가운데 */
  position?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div aria-hidden className="relative flex-1">
      {!failed && (
        <Image
          src={src}
          alt=""
          fill
          sizes="430px"
          loading="eager"
          onError={() => setFailed(true)}
          className={fit === "cover" ? "object-cover" : "object-contain"}
          style={position ? { objectPosition: position } : undefined}
        />
      )}
    </div>
  );
}
