"use client";
// 그래픽 영역에 넣는 정지 그림 (ART.md §7, #158). 영역 높이가 폰마다 달라도 잘리지 않게 전체를 보이게(contain) 넣는다.
// 그림 가장자리와 남는 곳이 모두 #0B0B0B 라 띠가 보이지 않는다. 못 불러오면 검정으로 비워 둔다 (PRD §24)
import Image from "next/image";
import { useState } from "react";

export function GameImage({ src }: { src: string }) {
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
          className="object-contain"
        />
      )}
    </div>
  );
}
