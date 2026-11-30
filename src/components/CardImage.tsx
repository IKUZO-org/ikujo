"use client";
// 카드 안에 넣는 작은 그림 (#194): 단서 카드의 단서 그림, 투표 칸과 해설 카드의 인물 썸네일.
// 자리 크기를 비율로 미리 잡아 그림이 늦게 와도 글이 밀리지 않는다. 못 불러오면 빈 면(surface)으로 둔다 (NFR-007, PRD §24)
import Image from "next/image";
import { useState } from "react";

export function CardImage({
  src,
  ratio,
  fit = "cover",
  sizes,
}: {
  src: string | null;
  /** 자리 비율 (CSS aspect-ratio). 예: "1 / 1", "5 / 4" */
  ratio: string;
  fit?: "cover" | "contain";
  /** next/image sizes. 화면에서 보이는 대략의 폭 */
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      aria-hidden
      className="relative block w-full overflow-hidden rounded-(--radius-sm) bg-(--color-bg)"
      style={{ aspectRatio: ratio }}
    >
      {src && !failed && (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className={fit === "cover" ? "object-cover" : "object-contain"}
        />
      )}
    </span>
  );
}
