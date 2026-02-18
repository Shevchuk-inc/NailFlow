import { STUDIO_COORDS } from "@/lib/constants";

export function MapEmbed() {
  const mapSrc = `https://www.google.com/maps?q=${STUDIO_COORDS.lat},${STUDIO_COORDS.lng}&hl=uk&z=15&output=embed`;
  return (
    <div className="glass-panel h-[320px] overflow-hidden sm:h-[380px]">
      <iframe
        title="Карта локації студії манікюру у Святопетрівському"
        src={mapSrc}
        loading="lazy"
        className="h-full w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
