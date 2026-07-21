"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { MenuItem, MenuContainer } from "@/components/ui/fluid-menu"
import { useLang } from "@/components/language"
import {
  Menu as MenuIcon,
  X,
  House,
  Flame,
  Package,
  Building2,
  Briefcase,
  Mail,
} from "lucide-react"

const pages = [
  { href: "/", en: "Home", th: "หน้าแรก", icon: House },
  { href: "/services", en: "Our Services", th: "บริการของเรา", icon: Flame },
  { href: "/products", en: "Partner & Product", th: "พันธมิตรและสินค้า", icon: Package },
  { href: "/company", en: "Company", th: "บริษัทของเรา", icon: Building2 },
  { href: "/careers", en: "Careers", th: "ร่วมงานกับเรา", icon: Briefcase },
  { href: "/contact", en: "Contact", th: "ติดต่อเรา", icon: Mail },
]

/** Floating fluid circular navigation, docked top-right with topic labels on the left. */
export function FluidNav() {
  const { t } = useLang()
  const router = useRouter()
  const pathname = usePathname()
  // Highlight the active page only after mount: the server may prerender this
  // layout for a different route, so pathname-dependent markup would mismatch
  // during hydration.
  const [current, setCurrent] = useState<string | null>(null)
  useEffect(() => setCurrent(pathname), [pathname])
  return (
    <nav aria-label={t("Site navigation", "เมนูหลัก")} className="fixed right-6 top-6 z-50">
      <MenuContainer labelSide="left">
        <MenuItem
          icon={
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-100 scale-100 rotate-0 [div[data-expanded=true]_&]:opacity-0 [div[data-expanded=true]_&]:scale-0 [div[data-expanded=true]_&]:rotate-180">
                <MenuIcon size={24} strokeWidth={1.5} />
              </div>
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-0 scale-0 -rotate-180 [div[data-expanded=true]_&]:opacity-100 [div[data-expanded=true]_&]:scale-100 [div[data-expanded=true]_&]:rotate-0">
                <X size={24} strokeWidth={1.5} />
              </div>
            </div>
          }
        />
        {pages.map(({ href, en, th, icon: Icon }) => (
          <MenuItem
            key={href}
            label={t(en, th)}
            onClick={() => {
              // router.push duplicates the fragment (#brands#brands); use plain
              // anchor navigation for hash targets instead.
              if (href.includes("#")) window.location.href = href
              else router.push(href)
            }}
            icon={
              <Icon
                size={24}
                strokeWidth={current === href ? 2.2 : 1.5}
                aria-label={t(en, th)}
                className={current === href ? "text-brand-green-deep" : undefined}
              />
            }
          />
        ))}
      </MenuContainer>
    </nav>
  )
}
