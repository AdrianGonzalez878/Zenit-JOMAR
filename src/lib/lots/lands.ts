export type Land = {
  code: string;
  label: string;
  priceLabel: string;
  aliases: string[];
  facts: string;
  suggested: string;
  photoUrls: string[];
  mapsUrl: string | null;
};

export const MAX_PHOTOS_PER_REPLY = 5;

export const LANDS: Land[] = [
  {
    code: "ZIMATLAN",
    label: "Zimatlán de Álvarez",
    priceLabel: "$480,000 MXN",
    aliases: ["zimatlan", "zimatlán", "simatlan", "simatlán", "zimatlan de alvarez", "zimatlán de álvarez"],
    facts:
      "Terreno de 210 m². Propiedad privada. En Zimatlán de Álvarez, Oaxaca, aproximadamente a 6 cuadras del Palacio Municipal, a una cuadra de AutoZone y a unos 100 m de la carretera federal a Puerto Escondido. Posible proyecto habitacional, sujeto a autorizaciones y factibilidad de servicios. Los servicios no están descritos en la ficha: no afirmes que hay o que faltan servicios; un asesor de nuestro equipo lo confirma. No afirmes que la documentación o la libertad de gravamen están comprobadas.",
    suggested:
      "Gracias por su interés en el terreno de Zimatlán de Álvarez. Cuenta con 210 m², es propiedad privada y está aproximadamente a 6 cuadras del Palacio Municipal, a una cuadra de AutoZone y a 100 m de la carretera federal a Puerto Escondido. Su precio es de $480,000 MXN.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/97a9ded9-c618-44c0-b5ba-c7f0d71ea663.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/031c1020-e6be-4438-9894-10e2097203ce.jpg",
    ],
    mapsUrl: null,
  },
  {
    code: "TLALIXTAC",
    label: "Tlalixtac de Cabrera",
    priceLabel: "$1,620,000 MXN",
    aliases: ["tlalixtac", "tlalixcac", "tlalistac", "talistac", "tlalixtac de cabrera"],
    facts:
      "Terreno de 600 m² (15 m de frente por 40 m de fondo). Propiedad privada. En Tlalixtac de Cabrera, aproximadamente a 3 minutos de la iglesia, el municipio y el mercado; cerca de Ciudad Administrativa, Macroplaza y Huayápam. Luz y drenaje disponibles para contratar. Precio equivalente a $2,700 por m². No afirmes que existe un pozo; su permiso y costo los confirma un asesor de nuestro equipo.",
    suggested:
      "El terreno de Tlalixtac de Cabrera tiene 600 m² (15 × 40 m) y está aproximadamente a 3 minutos del centro de la localidad. Es propiedad privada, con luz y drenaje para contratar. Lo mejor es el precio por metro cuadrado: tan solo $2,700. Una inversión de $1,620,000 MXN.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/59411bfe-9160-48d0-8256-a1fb053c292a.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/4f31d373-2db3-4a0e-ab37-5ea83a172f72.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/9aa5402c-83bd-4b63-9665-cea54e449d20.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/a16e2030-d716-469f-b8c5-900b686a8438.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/b15bf4e5-3773-471b-b480-a1f91e7db44a.jpg",
    ],
    mapsUrl: "https://maps.app.goo.gl/T8g8UnW2iGbTGREo7",
  },
  {
    code: "DONAJI",
    label: "Donají",
    priceLabel: "$1,900,000 MXN",
    aliases: ["donaji", "donají", "terreno con vistas"],
    facts:
      "Terreno de 299.84 m², medidas reportadas 19.90 × 15.06 m. En Donají, Oaxaca, con vistas panorámicas y ligera pendiente. Régimen ejidal; uso potencial residencial sujeto a autorizaciones y a las condiciones del régimen. Energía eléctrica disponible para conectar. No ofrezcas certeza jurídica ni escrituración; el deslince, el agua, el drenaje y las condiciones de adquisición los confirma un asesor de nuestro equipo.",
    suggested:
      "El terreno de Donají cuenta con 299.84 m², ligera pendiente y vistas panorámicas. Tiene régimen ejidal y energía eléctrica disponible para conectar. Su precio es de $1,900,000 MXN. Un asesor de nuestro equipo puede explicarle las condiciones de adquisición.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/07cd5f61-5cbe-46a0-acce-c64960e6c10d.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/c85458e5-355d-4bc3-9b99-7c474afa25e1.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/be944bd8-81b5-490a-a115-aabd5bf9fa9c.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/2af9363f-cb36-48c2-b5b2-cd84ac049e88.jpg",
    ],
    mapsUrl: null,
  },
  {
    code: "ATZOMPA",
    label: "Santa María Atzompa",
    priceLabel: "desde $980,000 MXN",
    aliases: ["atzompa", "santa maria atzompa", "santa maría atzompa"],
    facts:
      "Terreno totalmente plano de 400 m² (20 × 20 m). Propiedad privada. A un costado del Fraccionamiento Santa María Atzompa, a una calle del camino a San Lorenzo. Energía eléctrica disponible en la zona; no afirmes que está conectada. El importe del lote lo confirma un asesor de nuestro equipo (la planeación lo reporta desde $980,000 MXN). No afirmes agua, drenaje ni conexión eléctrica.",
    suggested:
      "En Santa María Atzompa tenemos un terreno plano de 400 m² (20 × 20 m), junto al fraccionamiento y a una calle del camino a San Lorenzo. Es propiedad privada, con energía eléctrica disponible en la zona. El precio anunciado es desde $980,000 MXN. Un asesor de nuestro equipo podrá confirmarle el importe exacto del terreno de su interés.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/838ade98-cabf-4a2d-8b8e-ed04b013414b.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/784bbc52-9a00-4103-a42f-e361501ce184.jpg",
    ],
    mapsUrl: null,
  },
  {
    code: "BUENOS_AIRES",
    label: "colonia Buenos Aires, Xoxocotlán",
    priceLabel: "$1,050,000 MXN",
    aliases: ["buenos aires", "colonia buenos aires", "xoxocotlan", "xoxocotlán"],
    facts:
      "Terreno plano de 412 m² (frente y fondo por confirmar). Propiedad privada. En la colonia Buenos Aires, Santa Cruz Xoxocotlán, a unos metros de la calle Alfonso Caso, camino a la Guardia Nacional. Servicios disponibles para contratar según ficha; cuáles y en qué condiciones lo confirma un asesor de nuestro equipo. No afirmes que el terreno está limpio ni que tiene servicios instalados.",
    suggested:
      "El terreno de la colonia Buenos Aires, Xoxocotlán, tiene 412 m² y está a unos metros de la calle Alfonso Caso, camino a la Guardia Nacional. Es un terreno plano con régimen de propiedad privada. Su precio es de $1,050,000 MXN. Un asesor de nuestro equipo puede explicarle los servicios y condiciones.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/fdf6a528-79a1-4db1-a552-c275dfef4bb5.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/ac4dbe33-a5f4-43a8-a206-de8857134e9a.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/fe217399-22b6-4d1d-9b4b-1da00de6b0d5.jpg",
    ],
    mapsUrl: null,
  },
  {
    code: "IXTALTEPEC",
    label: "Santiago Ixtaltepec",
    priceLabel: "$1,300,000 MXN",
    aliases: ["santiago ixtaltepec", "ixtaltepec"],
    facts:
      "Terreno de 500 m² (20 × 25 m). En la entrada principal de Santiago Ixtaltepec, aproximadamente a 500 m de la carretera federal; el catálogo reporta unos 25 minutos del centro de Oaxaca. La ficha reporta propiedad con carácter definitivo; la documentación exacta la confirma un asesor de nuestro equipo. Agua potable y energía eléctrica según ficha.",
    suggested:
      "El terreno de Santiago Ixtaltepec tiene 500 m² (20 × 25 m) y está en la entrada principal, a unos 500 m de la carretera federal. Cuenta con agua potable y energía eléctrica. Su precio es de $1,300,000 MXN. Una opción amplia para su proyecto.",
    photoUrls: [
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/e885fe23-f63c-4504-b673-cd91ad6ba328.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/9ea54657-6e4d-4f38-8d8d-dc75b7ee9d2f.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/625c5a5e-fa29-4b3b-912e-083d7cc28153.jpg",
      "https://kigucpvscmduyiskyghf.supabase.co/storage/v1/object/public/property-photos/3f264658-7866-4caf-8ff7-7b3f1c05dc9d.jpg",
    ],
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

export function landsIndex(): string {
  return LANDS.map((land) => `${land.label} (${land.priceLabel})`).join("; ");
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
