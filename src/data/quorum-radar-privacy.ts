// Privacy policy of the Findorum Android app. Installed apps link from Settings to these routes or to the old quorum-radar ones, redirected in astro.config.ts: keep both.
// Text checked against the app code (version 1.3.0, 103c0e6, edition without location). Strings may hold inline HTML.

/** Poner la fecha del día en que se publique, en formato AAAA-MM-DD (p. ej. "2026-12-20"). Mientras sea null, la página muestra «pendiente de publicar». */
export const LAST_UPDATED: string | null = "2026-12-25";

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
          "<b>Tus dispositivos vinculados</b>, si usas Mis cosas (desde la versión 1.3 se llama «Objetos Bluetooth»). La app lee la lista de dispositivos vinculados con tu móvil para que elijas cuáles quieres encontrar, y puede conectarse a ellos para medir su señal. De los ya vinculados, la app solo muestra los que Android identifica como accesorios: audio y vídeo, relojes, periféricos y salud. Lo demás solo entra si lo añades tú desde la app, y nunca si Android lo identifica como móvil u ordenador. Esa identificación puede ser incompleta.",
          "<b>Objetos que añades desde la app (desde la versión 1.2, con Android 13 o posterior).</b> Con «Añadir objeto», Android te enseña los dispositivos Bluetooth cercanos con nombre y tú eliges uno, por ejemplo una etiqueta para las llaves. La app no ve esa lista, solo lo que eliges, e intenta vincularlo con tu móvil. Es solo para objetos: la app rechaza lo que Android identifica como móvil u ordenador, aunque esa identificación puede ser incompleta. Al buscar una etiqueta añadida, la app se conecta a ella y, si la etiqueta lo permite, puedes hacerla sonar. Android puede necesitar la ubicación del móvil encendida para añadir un objeto; la app solo comprueba si está encendida, no lee dónde estás.",
          "<b>Aviso si se aleja, si lo activas (desde la versión 1.2).</b> La app se mantiene conectada por Bluetooth a los dispositivos de Mis cosas que elijas y te avisa si se pierde su señal. Funciona también en segundo plano, con la app cerrada o la pantalla apagada. Mientras está activo, una notificación lo indica y te deja pararlo. La app no guarda un historial de avisos ni dónde se perdió la señal.",
          "<b>Etiquetas NFC, si usas Mi inventario (desde la versión 1.2).</b> La app lee las etiquetas que acercas al móvil mientras tienes abierta esa pantalla. Cuando se lo pides, graba en ellas un código al azar, sin nombres ni datos tuyos. No guarda el número de serie de la etiqueta.",
          "<b>Mis cosas cerca de un sitio, si usas Mi inventario (desde la versión 1.2).</b> Mientras tienes abierto el inventario, la app busca también la señal de los dispositivos que elegiste en Mis cosas. Al acercar la etiqueta de un contenedor (desde la versión 1.3, «caja») que tiene sitio, apunta cuáles de ellos parecen estar cerca. Es una pista, no una posición exacta.",
          "<b>Fotos, si las añades en Mi inventario (desde la versión 1.3).</b> Puedes poner una a cada contenedor y a cada cosa. La hace la app de cámara de tu móvil o la eliges en el selector de Android; Findorum no ve el resto de tus fotos. Guarda una copia reducida, sin la ubicación ni otros metadatos. La foto recién hecha pasa por un archivo temporal, que puede llevar la ubicación si tu cámara la añade; la app no la usa y borra ese archivo al terminar o, si se cerró antes, al volver a abrirla. Tu app de cámara puede guardar además su propia copia, que Findorum no controla ni borra.",
          "<b>Préstamos, si los apuntas en Mi inventario (desde la versión 1.3).</b> Puedes anotar que has prestado una cosa, a quién y desde qué día. El nombre es opcional, lo escribes tú y puede ser un apodo. La app no accede a tus contactos ni avisa a esa persona. Si la cosa lleva un dispositivo de Mis cosas con el aviso activado, puedes indicarlo: mientras esté prestada, el aviso queda en pausa y no se apunta cerca de qué sitio se oye. La última vez que se detectó sí se sigue guardando.",
          "<b>Ropa (piloto), si la usas (desde la versión 1.3).</b> La app propone conjuntos con las prendas que apuntas y el tiempo que eliges: calor, suave o frío. Lo hace en tu móvil, con reglas fijas y sin inteligencia artificial. No consulta la previsión del tiempo.",
          "<b>Copia del inventario, si la haces (desde la versión 1.3).</b> La app crea un archivo cifrado con la contraseña que eliges y lo guarda donde tú digas. No guarda la contraseña: sin ella, la copia no se puede abrir. Para restaurarla, lee solo el archivo que eliges, y su contenido reemplaza todo el inventario que tengas.",
        ],
        after: [
          "Para el Bluetooth usa el permiso «Dispositivos cercanos» de Android. Para el aviso necesita además permiso para enviarte notificaciones, que se pide al activarlo si aún no lo tiene. Los permisos para usar NFC, vibrar y mantener el aviso en segundo plano los concede Android sin preguntarte.",
          "La versión 1.3 no añade permisos. Para las fotos, la app no pide permiso de cámara ni acceso a tu galería: usa la app de cámara y el selector de Android.",
          "La app no pide ni lee tu ubicación. Todo esto funciona en tu móvil, sin internet.",
        ],
      },
      {
        h: "Qué se guarda en tu móvil",
        list: [
          "Recuentos: cuántas personas se estiman, cuántos dispositivos hay de cada tipo y de algunos fabricantes, y a qué hora.",
          "Lo que escribes: el nombre de un lugar, su aforo y cuánta gente contaste.",
          "De los dispositivos que eliges en Mis cosas: el nombre que muestra el móvil, la última vez que se detectaron, si fue por anuncio Bluetooth o por conexión y cuáles tienen el aviso activado. Ese nombre puede incluir el de una persona si el dispositivo se llama así. De los que añades desde la app, también el número que Android da a esa asociación. La app no guarda su dirección Bluetooth; la de los añadidos desde la app la conserva Android con la asociación, hasta que los quites.",
          "De Mi inventario: los nombres, cantidades, notas y sitios que escribes, en qué contenedor guardaste cada cosa y cuándo, el código de cada etiqueta y la última vez que acercaste la de cada contenedor.",
          "También del inventario: cerca de qué sitio se oyó cada dispositivo de Mis cosas al acercar la etiqueta de un contenedor, y cuándo. Solo se guarda la última vez, no un historial.",
          "De las fotos del inventario (desde la versión 1.3): la copia reducida de cada una.",
          "De los préstamos (desde la versión 1.3): desde qué día, a quién, si lo escribes, y qué dispositivo de Mis cosas lleva la cosa, si lo indicas. No hay historial de préstamos.",
          "De Ropa (piloto) (desde la versión 1.3): el tipo, el color y el abrigo de cada prenda, y su nombre, si lo escribes. No se guardan los conjuntos propuestos.",
          "Tus ajustes de la app, como cada cuánto se toma una muestra.",
        ],
      },
      {
        h: "Con quién se comparte",
        p: [
          "Con nadie, salvo lo que tú exportes: un censo o el inventario, en un archivo CSV, o la copia cifrada del inventario (desde la versión 1.3). El archivo se crea donde tú elijas y no pasa por ningún servidor del desarrollador. Si eliges un servicio en la nube, ese servicio lo tratará según sus condiciones. El archivo de un censo no lleva nombres ni direcciones de dispositivos, pero el lugar, la hora y un recuento pequeño pueden revelar algo de personas concretas. El del inventario dice qué tienes y dónde lo guardas; no lleva fotos, préstamos ni ropa.",
          "La copia del inventario lleva lo que has escrito en él, en qué contenedor está cada cosa y desde cuándo, los códigos de las etiquetas y la última vez que acercaste la de cada contenedor. También los préstamos, con el nombre que hayas puesto y el del dispositivo de Mis cosas que lleve la cosa. No lleva las fotos, la ropa, los censos ni la lista de Mis cosas.",
          "Si guardas la copia en una nube, ese servicio puede ver que es un archivo de Findorum, su fecha y su tamaño, pero no lo que contiene si no tiene tu contraseña. Quien consiga el archivo puede probar contraseñas sin límite: elige una larga y que no uses en otro sitio.",
        ],
      },
      {
        h: "Protección",
        p: ["Los datos están en el espacio privado de la app y están excluidos de las copias de seguridad de Android y de la transferencia a otro móvil. El archivo CSV no va cifrado. La copia del inventario (desde la versión 1.3) sí: con AES-256 y una clave que sale de tu contraseña, de al menos 10 caracteres."],
      },
      {
        h: "Cuánto tiempo se conservan y cómo se borran",
        p: [
          "Hasta que los borres. Puedes borrar cada sesión, todas las sesiones, cada lugar (sus sesiones se quedan, sin lugar), cada contenedor (sus cosas se quedan, sin contenedor), cada cosa del inventario, cada foto, cada prenda y lo guardado en Mis cosas. Un sitio del inventario desaparece cuando ya no tiene contenedores. En Ajustes, «Borrar todos los datos» borra de una vez las sesiones, los lugares, el inventario con sus fotos y préstamos, la ropa y Mis cosas; tus ajustes se mantienen. Si hay un censo en marcha, termínalo antes: hasta entonces no se borra nada.",
          "Una foto se borra al quitarla o cambiarla, al borrar su contenedor o su cosa y al restaurar una copia. Mientras puedas deshacer ese cambio, el archivo sigue en el móvil; desaparece con el siguiente cambio del inventario, al salir de esa pantalla o, si la app se cerró antes, al volver a abrirla. Un préstamo se borra al marcar la cosa como devuelta, al guardarla en un contenedor o al borrarla. Qué dispositivo de Mis cosas lleva se recuerda para la próxima vez, hasta que lo cambies, borres la cosa o quites ese dispositivo.",
          "Al quitar un dispositivo de Mis cosas, o al borrarlo todo, su aviso se apaga y también se borra, igual que el último sitio donde se oyó. Si lo añadiste desde la app, se quita además su asociación en Android. Si quedó vinculado, el vínculo sigue en los ajustes de Bluetooth del móvil, donde puedes quitarlo. El código grabado en una etiqueta NFC se queda en ella; sin la app no dice nada.",
          "Al desinstalar la app se borra todo lo que guarda en tu móvil. Ni eso ni «Borrar todos los datos» tocan los archivos que hayas exportado, como el CSV o la copia del inventario, ni las fotos de tu galería; si quieres borrarlos, tienes que hacerlo tú. Los vínculos Bluetooth y los códigos de las etiquetas NFC también se quedan.",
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
          "<b>Your paired devices</b>, if you use My things (called “Bluetooth items” from version 1.3). The app reads the list of devices paired with your phone so you can choose which ones to find, and may connect to them to measure their signal. Of the devices already paired, the app only shows those Android identifies as accessories: audio and video, watches, peripherals and health. Anything else only gets in if you add it yourself from the app, and never if Android identifies it as a phone or a computer. That identification may be incomplete.",
          "<b>Items you add from the app (from version 1.2, on Android 13 or later).</b> With “Add item”, Android shows you nearby Bluetooth devices that have a name and you choose one, for example a tag for your keys. The app does not see that list, only what you choose, and tries to pair it with your phone. It is for items only: the app rejects anything Android identifies as a phone or a computer, although that identification may be incomplete. When you look for a tag you added, the app connects to it and, if the tag allows it, you can make it ring. Android may need the phone’s location to be on to add an item; the app only checks whether it is on, it does not read where you are.",
          "<b>Alert if it moves away, if you turn it on (from version 1.2).</b> The app stays connected over Bluetooth to the devices you choose in My things and alerts you if their signal is lost. It also works in the background, with the app closed or the screen off. While it is on, a notification shows it and lets you stop it. The app does not keep a history of alerts or where the signal was lost.",
          "<b>NFC tags, if you use My inventory (from version 1.2).</b> The app reads the tags you hold to your phone while that screen is open. When you ask it to, it writes a random code on them, with no names or personal data. It does not store the tag’s serial number.",
          "<b>My things near a place, if you use My inventory (from version 1.2).</b> While the inventory is open, the app also looks for the signal of the devices you chose in My things. When you scan the tag of a container (called a “box” from version 1.3) that has a place, it notes which of them seem to be nearby. It is a hint, not an exact position.",
          "<b>Photos, if you add them in My inventory (from version 1.3).</b> You can add one to each container and each thing. Your phone’s camera app takes it, or you choose one in Android’s picker; Findorum does not see your other photos. It keeps a smaller copy, without the location or other metadata. A photo you have just taken goes through a temporary file, which may carry the location if your camera adds it; the app does not use it and deletes that file when it finishes or, if it was closed first, when you open it again. Your camera app may also keep its own copy, which Findorum does not control or delete.",
          "<b>Loans, if you note them in My inventory (from version 1.3).</b> You can note that you have lent a thing, to whom and since what day. The name is optional, you type it yourself and it can be a nickname. The app does not access your contacts or notify that person. If the thing carries a device from My things with the alert turned on, you can say so: while it is on loan, the alert is paused and the app does not note which place it is heard near. The last time it was detected is still stored.",
          "<b>Clothes (trial), if you use it (from version 1.3).</b> The app suggests outfits from the garments you enter and the weather you choose: hot, mild or cold. It does this on your phone, with fixed rules and without artificial intelligence. It does not look up the weather forecast.",
          "<b>Inventory backup, if you make one (from version 1.3).</b> The app creates a file encrypted with the password you choose and saves it wherever you say. It does not keep the password: without it, the backup cannot be opened. To restore it, the app reads only the file you choose, and its contents replace your whole current inventory.",
        ],
        after: [
          "For Bluetooth, it uses Android’s “Nearby devices” permission. The alert also needs permission to send you notifications, which is requested when you turn it on if the app does not have it yet. Android grants the permissions to use NFC, vibrate and keep the alert running in the background without asking you.",
          "Version 1.3 adds no permissions. For photos, the app does not ask for camera permission or access to your gallery: it uses your camera app and Android’s picker.",
          "The app does not request or read your location. All of this works on your phone, without internet.",
        ],
      },
      {
        h: "What is stored on your phone",
        list: [
          "Counts: how many people are estimated, how many devices there are of each type and of some manufacturers, and at what time.",
          "What you type: the name of a place, its capacity and how many people you counted.",
          "For devices you choose in My things: the name shown by your phone, when they were last detected, whether they were detected through a Bluetooth advertisement or a connection, and which ones have the alert turned on. That name may include a person’s name if the device is named after them. For those you add from the app, also the number Android gives to that association. The app does not store their Bluetooth address; for those added from the app, Android keeps it with the association until you remove them.",
          "From My inventory: the names, quantities, notes and places you type, which container you put each thing in and when, each tag’s code and the last time you scanned each container’s tag.",
          "Also from the inventory: which place each device in My things was heard near when you scanned a container’s tag, and when. Only the last time is stored, not a history.",
          "From inventory photos (from version 1.3): the smaller copy of each one.",
          "From loans (from version 1.3): since what day, to whom, if you type it, and which device from My things the thing carries, if you say so. There is no loan history.",
          "From Clothes (trial) (from version 1.3): the type, colour and warmth of each garment, and its name, if you type one. Suggested outfits are not stored.",
          "Your app settings, such as how often a sample is taken.",
        ],
      },
      {
        h: "Who it is shared with",
        p: [
          "Nobody, except for what you export: a census or the inventory, as a CSV file, or the encrypted inventory backup (from version 1.3). The file is created wherever you choose and does not go through any server of the developer. If you choose a cloud service, that service will handle it under its own terms. A census file contains no device names or addresses, but the place, the time and a small count can reveal something about specific people. The inventory file says what you have and where you keep it; it contains no photos, loans or clothes.",
          "The inventory backup contains what you typed in it, which container each thing is in and since when, the tags’ codes and the last time you scanned each container’s tag. It also contains loans, with the name you entered and the name of the device from My things that the thing carries. It does not contain photos, clothes, censuses or the My things list.",
          "If you save the backup to a cloud service, that service can see that it is a Findorum file, its date and its size, but not what is inside unless it has your password. Anyone who gets the file can try passwords without limit: choose a long one that you do not use elsewhere.",
        ],
      },
      {
        h: "Protection",
        p: ["The data is in the app’s private storage and is excluded from Android backups and from transfers to a new phone. The CSV file is not encrypted. The inventory backup (from version 1.3) is: with AES-256 and a key derived from your password, which must have at least 10 characters."],
      },
      {
        h: "How long it is kept and how to delete it",
        p: [
          "Until you delete it. You can delete each session, all sessions, each place (its sessions are kept, without a place), each container (its things are kept, without a container), each thing in the inventory, each photo, each garment and what is stored in My things. A place in the inventory disappears once it has no containers. In Settings, “Delete all data” deletes sessions, places, the inventory with its photos and loans, clothes and My things in one go; your settings are kept. If a census is running, finish it first: until then nothing is erased.",
          "A photo is deleted when you remove or change it, when you delete its container or thing, and when you restore a backup. While you can still undo that change, the file stays on the phone; it goes with the next change to the inventory, when you leave that screen or, if the app was closed first, when you open it again. A loan is deleted when you mark the thing as returned, put it in a container or delete it. Which device from My things it carries is remembered for next time, until you change it, delete the thing or remove that device.",
          "When you remove a device from My things, or delete everything, its alert is turned off and deleted too, and so is the last place it was heard near. If you added it from the app, its association in Android is also removed. If it was paired, the pairing stays in the phone’s Bluetooth settings, where you can remove it. The code written on an NFC tag stays on it; without the app it means nothing.",
          "Uninstalling the app deletes everything it stores on your phone. Neither that nor “Delete all data” touches the files you exported, such as the CSV or the inventory backup, or the photos in your gallery; if you want to delete those, you have to do it yourself. Bluetooth pairings and the codes on NFC tags also stay.",
        ],
      },
      { h: "Children", p: ["The app is not directed at children."] },
      { h: "Google Play", p: ["Google handles download data under its own policy and may give the developer statistics and crash reports."] },
      { h: "Changes", p: ["If the app starts using other data, this page will be updated before that version is published."] },
    ],
  },
};
