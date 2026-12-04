"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { LocaleFlag } from "@/components/LocaleFlag";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const LOCALES = ["en", "fr", "ar"];
  const firstSegment = pathname.split("/")[1] ?? "";
  // Un-prefixed entry URLs ("/", "/about/") serve the English pages
  const currentLang = LOCALES.includes(firstSegment) ? firstSegment : "en";

  const languages = [
    { code: "en" as const, label: "English" },
    { code: "fr" as const, label: "Français" },
    { code: "ar" as const, label: "العربية" },
  ];

  const handleLanguageChange = (lang: string) => {
    if (lang === currentLang) return;
    
    // Remember the choice for one year: the server sends "/" visitors to this language next time
    // (cookie read by .htaccess / vercel.json, so there is no client-side flash or extra page).
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000; samesite=lax`;

    const segments = pathname.split("/");
    if (LOCALES.includes(segments[1])) segments[1] = lang;
    else segments.splice(1, 0, lang); // "/about/" -> "/fr/about/"
    const newPath = segments.join("/").replace(/\/{2,}/g, "/");

    setIsOpen(false);
    router.push(newPath.endsWith("/") ? newPath : `${newPath}/`);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLanguage = languages.find((l) => l.code === currentLang) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Language: ${currentLanguage.label}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg hover:bg-[#F1EBE1] transition-colors bg-transparent"
      >
        <LocaleFlag code={currentLanguage.code} decorative />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Choose language"
          className="absolute top-full end-0 mt-1.5 w-40 bg-background border border-border rounded-lg shadow-elevated z-50 overflow-hidden"
        >
          <div className="py-1">
            {languages.map((lang) => (
              <button
                type="button"
                role="option"
                aria-selected={currentLang === lang.code}
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 text-sm text-start hover:bg-accent transition-colors ${
                  currentLang === lang.code ? "bg-accent/50 font-semibold text-foreground" : "font-medium text-muted-foreground hover:text-foreground"
                }`}
              >
                <LocaleFlag code={lang.code} className="w-5 h-auto rounded-sm shadow-sm" />
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
