"use client";

import { ExternalLink } from "lucide-react";
import { T, useLocalized } from "@/components/preferences";
import { common, localize } from "@/lib/content";

export function ContactMap() {
  const text = useLocalized();

  if (!common.mapsUrl && !common.mapsEmbedUrl) return null;

  return (
    <div className="contact-map">
      <div className="contact-map-heading">
        <div>
          <h2><T value={localize("موقع المقر الرئيسي", "Head office location")} /></h2>
          <p><T value={common.address} /></p>
        </div>
        {common.mapsUrl && <a
          className="button button-secondary"
          href={common.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <T value={localize("فتح في خرائط Google", "Open in Google Maps")} />
          <ExternalLink size={17} aria-hidden="true" />
        </a>}
      </div>
      {common.mapsEmbedUrl && <iframe
        src={common.mapsEmbedUrl}
        title={text(localize("خريطة عنوان مقر مجموعة فري إم", "Map of Frey-M head office address"))}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="contact-map-frame"
      />}
    </div>
  );
}
