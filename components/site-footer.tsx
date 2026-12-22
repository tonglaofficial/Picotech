"use client"

import Image from "next/image"
import Link from "next/link"
import { Bi, L } from "@/components/language"
import { getSiteInfo } from "@/lib/content"

const footerLinks = [
  { href: "/services", en: "Our Services", th: "บริการของเรา" },
  { href: "/company", en: "Company", th: "บริษัทของเรา" },
  { href: "/qhse", en: "QHSE", th: "QHSE" },
  { href: "/careers", en: "Careers", th: "ร่วมงานกับเรา" },
  { href: "/contact", en: "Contact", th: "ติดต่อเรา" },
]

export function SiteFooter() {
  const site = getSiteInfo()
  return (
    <footer className="bg-navy-950 py-12 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <div className="flex items-center gap-3">
          <Image src="/logo-mark.png" alt="Pico Technology World logo" width={56} height={56} />
          <span className="font-heading font-semibold text-white">
            <L text={site.companyName} />
          </span>
        </div>
        <p className="max-w-md text-sm">
          <Bi
            en="Fire protection engineering company based in Bangkok, protecting lives and assets across Thailand since 2000."
            th="บริษัทวิศวกรรมระบบป้องกันอัคคีภัยในกรุงเทพฯ ปกป้องชีวิตและทรัพย์สินทั่วประเทศไทยตั้งแต่ปี 2543"
          />
        </p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {footerLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
              <Bi en={l.en} th={l.th} />
            </Link>
          ))}
        </nav>
        {site.social.length > 0 && (
          <div className="flex gap-4 text-sm">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        )}
        <p className="text-xs">
          <L text={site.address} />
          <br />
          <Bi en="Tel. " th="โทร. " />
          <L text={site.phone} />
        </p>
        <p className="text-xs">
          © 2026 <Bi en="Pico Technology World Co., Ltd. All rights reserved." th="บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด สงวนลิขสิทธิ์" />
        </p>
      </div>
    </footer>
  )
}
