// Privacy policy of the Findorum Android app. Installed apps link from Settings to these routes or to the old quorum-radar ones, redirected in astro.config.ts: keep both.
// Text checked against the app code (version 0.6.0, b1be0e8, edition without location). Strings may hold inline HTML.

/** Poner la fecha del día en que se publique, en formato AAAA-MM-DD (p. ej. "2026-12-20"). Mientras sea null, la página muestra «pendiente de publicar». */
export const LAST_UPDATED: string | null = "2026-12-24";

export const CONTACT = "findorum@rafavm.dev";

const mail = `<a href="mailto:${CONTACT}">${CONTACT}</a>`;

export const privacyPaths = {
  es: "/es/productos/findorum/privacidad/",
  en: "/en/products/findorum/privacy/",
} as const;

type Section = { h: string; p?: string[]; list?: string[]; after?: string[] };

export const privacy: Record<"es" | "en", { title: string; description: string; back: string; updated: string; pending: string; intro: string[]; sections: Section[] }> = {
  es: {
    title: "Política de privacidad de Findorum",
    description: "Qué datos usa y guarda la app Findorum, con quién se comparten y cómo se borran.",
    back: "Volver a Findorum",
    updated: "Última actualización",
    pending: "pendiente de publicar",
    intro: [
      `Findorum es una app de Rafael Vera Marañón; en Google Play figura con la cuenta de desarrollador «Rafael Vera». Contacto para cuestiones de privacidad: ${mail}.`,
      "<b>En resumen.</b> La app guarda sus datos en tu móvil. No tiene permiso de internet, cuentas, anuncios ni herramientas de análisis, y no pide permiso de ubicación. El desarrollador no recibe lo que guardas en ella.",
    ],
    sections: [
      {
        h: "Qué usa la app",
        list: [
          "<b>Señales Bluetooth cercanas.</b> Sirven para estimar cuánta gente hay. La dirección Bluetooth de cada dispositivo se usa solo en memoria, para no contarlo dos veces, y no se guarda. Tampoco se guardan los nombres de los dispositivos que se cuentan.",
          "<b>Tus dispositivos vinculados</b>, si usas Mis cosas. La app lee la lista de dispositivos vinculados con tu móvil para que elijas cuáles quieres encontrar, y puede conectarse a ellos para medir su señal. La app solo muestra los que Android identifica como accesorios: audio y vídeo, relojes, periféricos y salud. Esa identificación puede ser incompleta.",
        ],
        after: ["Para las dos cosas usa el permiso «Dispositivos cercanos» de Android. La app no pide ni lee tu ubicación."],
      },
      {
        h: "Qué se guarda en tu móvil",
        list: [
          "Recuentos: cuántas personas se estiman, cuántos dispositivos hay de cada tipo y de algunos fabricantes, y a qué hora.",
          "Lo que escribes: el nombre de un lugar, su aforo y cuánta gente contaste.",
          "De los dispositivos que eliges en Mis cosas: el nombre que muestra el móvil, la última vez que se detectaron y si fue por anuncio Bluetooth o por conexión. Ese nombre puede incluir el de una persona si el dispositivo se llama así. Su dirección Bluetooth no se guarda.",
          "Tus ajustes de la app, como cada cuánto se toma una muestra.",
        ],
      },
      {
        h: "Con quién se comparte",
        p: [
          "Con nadie, salvo que tú exportes un censo. En ese caso se crea un archivo CSV donde tú elijas. Si eliges un servicio en la nube, ese servicio lo tratará según sus condiciones. El archivo no lleva nombres ni direcciones de dispositivos, pero el lugar, la hora y un recuento pequeño pueden revelar algo de personas concretas.",
        ],
      },
      {
        h: "Protección",
        p: ["Los datos están en el espacio privado de la app y están excluidos de las copias de seguridad de Android y de la transferencia a otro móvil. El archivo CSV no va cifrado."],
      },
      {
        h: "Cuánto tiempo se conservan y cómo se borran",
        p: [
          "Hasta que los borres. Puedes borrar cada sesión, todas las sesiones, cada lugar (sus sesiones se quedan, sin lugar) y lo guardado en Mis cosas. En Ajustes, «Borrar todos los datos» borra de una vez las sesiones, los lugares y Mis cosas; tus ajustes se mantienen. Si hay un censo en marcha, termínalo antes: hasta entonces no se borra nada.",
          "Al desinstalar la app se borra todo lo anterior. Los archivos que hayas exportado tienes que borrarlos tú.",
        ],
      },
      { h: "Niños", p: ["La app no está dirigida a niños."] },
      { h: "Google Play", p: ["Google trata los datos de la descarga según su propia política y puede dar al desarrollador estadísticas e informes de fallos."] },
      { h: "Cambios", p: ["Si la app empieza a usar otros datos, esta página se actualizará antes de publicar esa versión."] },
    ],
  },
  en: {
    title: "Findorum privacy policy",
    description: "What data the Findorum app uses and stores, who it is shared with and how to delete it.",
    back: "Back to Findorum",
    updated: "Last updated",
    pending: "pending publication",
    intro: [
      `Findorum is an app by Rafael Vera Marañón; on Google Play it is listed under the developer account “Rafael Vera”. Privacy contact: ${mail}.`,
      "<b>In short.</b> The app stores its data on your phone. It has no internet permission, accounts, ads or analytics tools, and it does not ask for location permission. The developer does not receive what you store in it.",
    ],
    sections: [
      {
        h: "What the app uses",
        list: [
          "<b>Nearby Bluetooth signals.</b> They are used to estimate how many people are around. The Bluetooth address of each device is used only in memory, to avoid counting it twice, and is not stored. The names of the devices it counts are not stored either.",
          "<b>Your paired devices</b>, if you use My things. The app reads the list of devices paired with your phone so you can choose which ones to find, and may connect to them to measure their signal. The app only shows those Android identifies as accessories: audio and video, watches, peripherals and health. That identification may be incomplete.",
        ],
        after: ["For both, it uses Android’s “Nearby devices” permission. The app does not request or read your location."],
      },
      {
        h: "What is stored on your phone",
        list: [
          "Counts: how many people are estimated, how many devices there are of each type and of some manufacturers, and at what time.",
          "What you type: the name of a place, its capacity and how many people you counted.",
          "For devices you choose in My things: the name shown by your phone, when they were last detected, and whether they were detected through a Bluetooth advertisement or a connection. That name may include a person’s name if the device is named after them. Their Bluetooth address is not stored.",
          "Your app settings, such as how often a sample is taken.",
        ],
      },
      {
        h: "Who it is shared with",
        p: [
          "Nobody, unless you export a census. In that case, a CSV file is created wherever you choose. If you choose a cloud service, that service will handle it under its own terms. The file contains no device names or addresses, but the place, the time and a small count can reveal something about specific people.",
        ],
      },
      {
        h: "Protection",
        p: ["The data is in the app’s private storage and is excluded from Android backups and from transfers to a new phone. The CSV file is not encrypted."],
      },
      {
        h: "How long it is kept and how to delete it",
        p: [
          "Until you delete it. You can delete each session, all sessions, each place (its sessions are kept, without a place) and what is stored in My things. In Settings, “Delete all data” deletes sessions, places and My things in one go; your settings are kept. If a census is running, finish it first: until then nothing is erased.",
          "Uninstalling the app deletes all of the above. You have to delete any files you exported yourself.",
        ],
      },
      { h: "Children", p: ["The app is not directed at children."] },
      { h: "Google Play", p: ["Google handles download data under its own policy and may give the developer statistics and crash reports."] },
      { h: "Changes", p: ["If the app starts using other data, this page will be updated before that version is published."] },
    ],
  },
};
