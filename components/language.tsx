"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { Globe } from "lucide-react"

type Lang = "en" | "th"

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "th",
  setLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Thai first: the site opens in Thai unless the visitor previously chose English.
  const [lang, setLangState] = useState<Lang>("th")

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ptw-lang")
      if (saved === "en") {
        setLangState("en")
        document.documentElement.lang = "en"
      }
    } catch {}
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    document.documentElement.lang = l
    try {
      localStorage.setItem("ptw-lang", l)
    } catch {}
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const t = (en: string, th: string) => (lang === "th" ? th : en)
  const tl = (text: { en: string; th: string }) => (lang === "th" ? text.th : text.en)
  return { lang, setLang, t, tl }
}

/** Renders the English or Thai string based on the active language. */
export function Bi({ en, th }: { en: string; th: string }) {
  const { lang } = useContext(LangContext)
  return <>{lang === "th" ? th : en}</>
}

/** Renders a Localized value from the content data layer. */
export function L({ text }: { text: { en: string; th: string } }) {
  const { lang } = useContext(LangContext)
  return <>{lang === "th" ? text.th : text.en}</>
}

/** Globe button that switches EN/ไทย — sits at the right end of SiteHeader, dimmed like the nav links. */
export function LangToggle() {
  const { lang, setLang } = useLang()
  const label = lang === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setLang(lang === "th" ? "en" : "th")}
      className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center opacity-65 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100"
    >
      <Globe size={22} strokeWidth={1.8} />
    </button>
  )
}
