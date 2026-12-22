import type { ReactNode } from "react"
import type { SectorKind } from "@/lib/content/types"

/**
 * Line drawings of building types, one per business sector. Every drawing shares
 * a 200×100 box and stands on its bottom edge, so a row reads as one skyline.
 * Classes: b = body, t = tinted body, w = window, a = green accent, l = line only.
 */
const drawings: Record<SectorKind, ReactNode> = {
  industrial: (
    <>
      <path className="t" d="M146 100V22h12v78M166 100V34h12v66" />
      <path className="b" d="M22 100V58l28-16v16l28-16v16l28-16v16l28-16v58z" />
      <path className="w" d="M34 70h16v10H34zM62 70h16v10H62zM90 70h16v10H90z" />
      <path className="b" d="M112 100V82h14v18" />
      <path className="a" d="M152 14c0-5 7-3 7-9M172 26c0-5 7-3 7-9" />
    </>
  ),
  energy: (
    <>
      <path className="t" d="M20 100V60a26 7 0 0 1 52 0v40z" />
      <path className="l" d="M20 60a26 7 0 0 0 52 0M20 80a26 7 0 0 0 52 0" />
      <path className="b" d="M80 100V74a18 5 0 0 1 36 0v26z" />
      <path className="l" d="M80 74a18 5 0 0 0 36 0" />
      <path className="l" d="M136 100l16-88 16 88M140 78h24M144 56h16M136 78l24-22M168 78l-24-22M130 40h44M136 26h32M130 40l22-14 22 14" />
      <path className="a" d="M130 40v7M174 40v7M136 26v7M168 26v7" />
    </>
  ),
  hospital: (
    <>
      <path className="t" d="M26 100V56h38v44M136 100V56h38v44" />
      <path className="b" d="M64 100V20h72v80z" />
      <path className="a" d="M100 30v18M91 39h18" />
      <path className="w" d="M74 58h12v9H74zM94 58h12v9H94zM114 58h12v9h-12zM74 74h12v9H74zM114 74h12v9h-12zM36 66h18v8H36zM36 82h18v8H36zM146 66h18v8h-18zM146 82h18v8h-18z" />
      <path className="b" d="M93 100V78h14v22M100 78v22" />
    </>
  ),
  education: (
    <>
      <path className="t" d="M18 100V60h52v40M130 100V60h52v40" />
      <path className="b" d="M70 100V52l30-20 30 20v48z" />
      <path className="l" d="M100 32V10" />
      <path className="a" d="M100 10h18l-5 5 5 5h-18" />
      <circle className="w" cx="100" cy="56" r="7" />
      <path className="l" d="M100 52v4l3 2" />
      <path className="w" d="M28 70h12v12H28zM48 70h12v12H48zM140 70h12v12h-12zM160 70h12v12h-12z" />
      <path className="b" d="M91 100V76h18v24M100 76v24" />
    </>
  ),
  transport: (
    <>
      <path className="b" d="M12 72h126v8H12zM32 80h10v20H32zM106 80h10v20h-10z" />
      <path className="t" d="M20 72V50q0-6 6-6h82q14 2 20 20v8z" />
      <path className="w" d="M28 52h16v10H28zM50 52h16v10H50zM72 52h16v10H72zM94 52h12q6 2 9 10H94z" />
      <path className="l" d="M156 100l10-72 10 72M159 80h14M161 62h10M163 44h6M159 80l12-18M173 80l-12-18" />
      <path className="a" d="M156 28a10 10 0 0 1 0-14M176 28a10 10 0 0 0 0-14M150 34a19 19 0 0 1 0-26M182 34a19 19 0 0 0 0-26" />
      <circle className="w" cx="166" cy="21" r="3" />
    </>
  ),
  bank: (
    <>
      <path className="t" d="M40 46L100 14l60 32z" />
      <path className="b" d="M44 46h112v8H44zM52 54h10v34H52zM76 54h10v34H76zM114 54h10v34h-10zM138 54h10v34h-10zM44 88h112v6H44zM36 94h128v6H36z" />
      <path className="b" d="M93 88V64h14v24" />
      <circle className="a" cx="100" cy="34" r="5" />
    </>
  ),
  commercial: (
    <>
      <path className="b" d="M96 100V12h46v88z" />
      <path className="w" d="M104 22h10v8h-10zM124 22h10v8h-10zM104 38h10v8h-10zM124 38h10v8h-10zM104 54h10v8h-10zM124 54h10v8h-10zM104 70h10v8h-10zM124 70h10v8h-10z" />
      <path className="t" d="M26 100V56h70v44" />
      <path className="b" d="M22 56h74v8a6 6 0 0 1-12.300 0a6 6 0 0 1-12.300 0a6 6 0 0 1-12.300 0a6 6 0 0 1-12.300 0a6 6 0 0 1-12.300 0a6 6 0 0 1-12.500 0z" />
      <path className="w" d="M34 78h22v14H34z" />
      <path className="b" d="M68 100V78h16v22M142 100V60h32v40" />
      <path className="w" d="M150 70h16v8h-16zM150 84h16v8h-16z" />
      <path className="a" d="M119 12V4" />
    </>
  ),
  government: (
    <>
      <path className="t" d="M22 100V58h46v42M132 100V58h46v42" />
      <path className="b" d="M68 100V46h64v54z" />
      <path className="t" d="M62 46l38-22 38 22z" />
      <path className="l" d="M100 24V6" />
      <path className="a" d="M100 6h16v9h-16" />
      <path className="w" d="M32 68h10v12H32zM50 68h10v12H50zM140 68h10v12h-10zM158 68h10v12h-10zM76 58h10v12H76zM114 58h10v12h-10z" />
      <path className="b" d="M92 100V72h16v28M76 100V78M124 100V78" />
    </>
  ),
}

export function SectorGraphic({ kind, className = "" }: { kind: SectorKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      aria-hidden="true"
      fill="none"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`stroke-navy-800 [&_.a]:stroke-brand-green-deep [&_.a]:[stroke-width:2.6] [&_.b]:fill-white [&_.t]:fill-brand-blue/10 [&_.w]:fill-brand-blue/20 [&_.w]:stroke-brand-blue ${className}`}
    >
      {drawings[kind]}
    </svg>
  )
}
