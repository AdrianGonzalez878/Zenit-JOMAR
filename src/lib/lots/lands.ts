export type LandCode = "DONAJI" | "TLALIXTAC" | "ZIMATLAN";

export type Land = {
  code: LandCode;
  label: string;
  aliases: string[];
  photoUrls: string[];
  mapsUrl: string | null;
};

export const MAX_PHOTOS_PER_REPLY = 5;

export const LANDS: Land[] = [
  {
    code: "DONAJI",
    label: "Donají",
    aliases: ["donaji", "donají"],
    photoUrls: [],
    mapsUrl: null,
  },
  {
    code: "TLALIXTAC",
    label: "Tlalixtac",
    aliases: ["tlalixtac", "tlalistac", "talistac", "tlalixtac de cabrera"],
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/5148e593-3578-4b3f-8f3f-c7228721e24a.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/7df98eac-3e95-4d64-aab6-26a8f377a6b1.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/dcff8f17-9098-4bc8-bc50-cf4d58e8c78c.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/f982d436-4912-4020-84b3-2e9fe2cd278a.jpg",
    ],
    mapsUrl: "https://maps.app.goo.gl/T8g8UnW2iGbTGREo7",
  },
  {
    code: "ZIMATLAN",
    label: "Zimatlán",
    aliases: ["zimatlan", "zimatlán", "simatlan", "simatlán", "zimatlan de alvarez", "zimatlán de álvarez"],
    photoUrls: [],
    mapsUrl: null,
  },
];

export function fold(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function lastMentionedLand(text: string): Land | null {
  const folded = fold(text);
  let best: { land: Land; index: number } | null = null;
  for (const land of LANDS) {
    for (const alias of land.aliases) {
      const index = folded.lastIndexOf(fold(alias));
      if (index === -1) continue;
      if (!best || index >= best.index) best = { land, index };
    }
  }
  return best?.land ?? null;
}

export function resolveLand(current: string, history: string, referral = ""): Land | null {
  return lastMentionedLand(`${referral}\n${current}`) ?? lastMentionedLand(history);
}

const PHOTO_WORDS =
  /\b(foto|fotos|fotografia|fotografias|imagen|imagenes|como se ve|ensen[ae]me|croquis|plano|planos|fachada)\b/;

const LOCATION_WORDS =
  /\b(ubicacion|ubicaciones|como llegar|como llego|localizacion|direccion|mapa|maps|pin|donde queda|donde esta|donde se encuentra)\b/;

export function customerWantsLandPhotos(text: string): boolean {
  return PHOTO_WORDS.test(fold(text));
}

export function customerWantsLandLocation(text: string): boolean {
  return LOCATION_WORDS.test(fold(text));
}

export function photosDidNotArrive(text: string): boolean {
  return /\b(no me llegaron|no me llegan|no llegaron|no llegan|otra vez|de nuevo)\b/.test(fold(text));
}
