export function SasaBackground() {
  return (
    <div className="sasa-bg" aria-hidden="true">
      {/* 右上から大きく垂れ下がる笹の葉シルエット（葉のみ） */}
      <svg
        className="sasa-bg-tr"
        viewBox="0 0 600 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 奥の大きな葉（右から左へゆるく弧を描く） */}
        <path
          d="M620 -20C470 -10 310 52 168 176C136 204 108 232 82 260C188 222 308 184 426 122C504 80 568 34 620 -20Z"
          fill="currentColor"
          opacity="0.55"
        />
        {/* 中央の最も大きな垂れ葉 */}
        <path
          d="M630 12C508 66 392 168 308 312C278 364 254 416 238 468C324 388 416 296 492 194C548 120 594 58 630 12Z"
          fill="currentColor"
          opacity="0.85"
        />
        {/* 手前右寄りの垂れ葉 */}
        <path
          d="M632 54C554 148 504 268 486 408C480 452 478 492 482 530C534 446 582 344 612 224C624 166 630 108 632 54Z"
          fill="currentColor"
          opacity="0.68"
        />
      </svg>

      {/* 左下から大きく覗く笹の葉シルエット（葉のみ） */}
      <svg
        className="sasa-bg-bl"
        viewBox="0 0 540 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 上に向かって伸びる大きな葉 */}
        <path
          d="M-30 500C42 384 114 252 162 114C178 68 190 26 196 -12C122 68 58 176 12 296C-10 356 -24 426 -30 500Z"
          fill="currentColor"
          opacity="0.6"
        />
        {/* 右斜め上へ大きく広がる葉 */}
        <path
          d="M-24 504C94 428 228 332 352 214C392 176 426 140 454 104C348 156 232 228 124 322C66 372 16 434 -24 504Z"
          fill="currentColor"
          opacity="0.85"
        />
        {/* 下寄りに低く伸びる葉 */}
        <path
          d="M-18 506C116 482 260 442 394 374C438 352 476 328 510 302C396 326 274 362 156 414C92 442 34 474 -18 506Z"
          fill="currentColor"
          opacity="0.52"
        />
      </svg>
    </div>
  );
}
