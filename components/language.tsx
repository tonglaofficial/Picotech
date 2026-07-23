"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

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

/** EN/ไทย pill toggle — positioned by TopChrome (top bar, beside the fluid nav). */
export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex overflow-hidden rounded-full border border-white/25 bg-navy-950/70 backdrop-blur"
    >
      {(["en", "th"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`cursor-pointer px-4 py-1.5 text-xs font-semibold tracking-wider transition-colors ${
            lang === l ? "bg-brand-blue text-white" : "text-slate-300 hover:text-white"
          }`}
        >
          {l === "en" ? "EN" : "ไทย"}
        </button>
      ))}
    </div>
  )
}
