import { useState } from "react";
import { Download, MapPin, RotateCw, Search } from "lucide-react";
import { Shell } from "@/components/Layout";
import { site } from "@/config/site";

export function Hero({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const [imgIndex, setImgIndex] = useState(0);

  function nextProfileImage() {
    const next = (imgIndex + 1) % site.profileImages.length;
    setImgIndex(next);
    window.dispatchEvent(new CustomEvent("profileImageChanged", { detail: next }));
  }

  return (
    <section aria-labelledby="profile-heading">
      <Shell className="px-5 py-6 sm:px-8 sm:py-9">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="relative w-20 shrink-0 rounded-sm border border-[var(--line)] bg-stripes p-1 sm:w-28 sm:p-1.5">
            <div className="profile-print">
              <img
                src={site.profileImages[imgIndex]}
                alt={`Portrait of ${site.name}`}
                width={460}
                height={460}
                className="block size-full object-cover grayscale mix-blend-multiply"
              />
            </div>
            {site.profileImages.length > 1 && (
              <button
                type="button"
                onClick={nextProfileImage}
                aria-label="Switch profile image"
                className="absolute inset-0 flex items-end justify-end rounded-sm p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
              >
                <span className="rounded-full bg-black/75 p-1">
                  <RotateCw size={14} aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
          <div className="min-w-0">
            <h1 id="profile-heading" className="font-serif text-[38px] leading-none tracking-tight text-[var(--fg)] sm:text-5xl">
              {site.name}
            </h1>
            <p className="mt-1.5 font-mono text-sm text-[var(--fg)]">{site.role}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--muted)]">
              <MapPin size={13} aria-hidden="true" /> {site.location}
            </p>
          </div>
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="ml-auto hidden items-center gap-1.5 self-start rounded-lg border border-[var(--line)] px-2.5 py-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)] sm:flex"
            >
              <Search size={13} aria-hidden="true" /> ⌘K
            </button>
          )}
        </div>

        <div className="mt-5 sm:mt-7">
          <p className="text-[17px] leading-relaxed text-[var(--muted)] sm:text-lg">
            At Twinnie, I automated 3D garment creation and cut production time from{" "}
            <strong className="font-semibold text-[var(--fg)]">one day to about 30 minutes.</strong>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="#projects"
              className="inline-flex min-h-10 items-center rounded-md bg-[var(--fg)] px-3 text-[13px] font-semibold text-[var(--bg)] hover:opacity-80"
            >
              See my work
            </a>
            <a
              href={site.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center text-[13px] font-medium text-[var(--fg)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-current"
            >
              View résumé
            </a>
            <a
              href={site.socials.resume}
              download
              className="inline-flex min-h-10 items-center gap-1.5 text-[13px] font-medium text-[var(--fg)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-current"
            >
              <Download size={14} aria-hidden="true" /> Download résumé
            </a>
          </div>
        </div>
      </Shell>
    </section>
  );
}
