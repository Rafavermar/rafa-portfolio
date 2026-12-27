// Privacy policy of the Findorum Android app. Installed apps link from Settings to these routes or to the old quorum-radar ones, redirected in astro.config.ts: keep both.
// Text and screen names checked against the app code (version 1.4.4, 0e959f1, edition without location). Strings may hold inline HTML.

/** Poner la fecha del día en que se publique, en formato AAAA-MM-DD (p. ej. "2026-12-20"). Mientras sea null, la página muestra «pendiente de publicar». */
export const LAST_UPDATED: string | null = "2026-12-27";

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
      "<b>En resumen.</b> La app guarda sus datos en tu móvil. No tiene permiso de internet, cuentas, anuncios ni herramientas de análisis, y no pide permiso de ubicación. Para funcionar lee algunos datos del móvil, como las señales Bluetooth, pero no los envía. El desarrollador no recibe ni lo que lee la app ni lo que guardas en ella.",
    ],
    sections: [
      {
        h: "Qué usa la app",
        list: [
          "<b>Mis cosas.</b> Desde la versión 1.4 es la lista de todo lo tuyo: lo que apuntas (cosas, cajas y sitios) y los objetos Bluetooth que eliges. En versiones anteriores estaban en dos pantallas: «Mi inventario» y «Objetos Bluetooth» (hasta la 1.2, «Mis cosas»). En esta página, «inventario» es lo que apuntas, y «caja», cualquier sitio donde guardas cosas, como un cajón o un mueble.",
          "<b>Señales Bluetooth de alrededor, si haces un censo o enciendes «Entorno anónimo»</b> (hasta la versión 1.3, también al abrir Radar). Sirven para estimar cuánta gente hay y, desde la versión 1.4, para decir cuántos dispositivos se oyen. De cada señal la app usa la dirección Bluetooth, la intensidad y lo que el dispositivo anuncia: códigos de fabricante, tipo de aparato, servicios y si lleva nombre, pero no cuál. Para no contar dos veces el mismo dispositivo, convierte su dirección en un código con una clave al azar, distinta en cada escaneo. Todo eso ocurre solo en la memoria del móvil: no se guardan la dirección, el código, la clave ni el nombre. Los datos de cada dispositivo se descartan como mucho dos minutos después de dejar de oírlo, y todos al parar el escaneo.",
          "<b>Entorno anónimo (desde la versión 1.4).</b> Es una capa de Radar que está apagada hasta que la enciendes; si la dejas encendida, vuelve a escuchar al abrir Radar. Enseña cada dispositivo de alrededor que se oye como un punto gris sin nombre, a una distancia aproximada y sin dirección (en la versión 1.4.0, solo cuántos se oyen muy cerca, cerca y lejos). También enseña cuántos son, cuántas personas se estiman y cuánto ha cambiado esa estimación en cinco minutos. No enseña nombres, tipos ni marcas, y no permite elegir ni buscar un dispositivo. Para no contar tus dispositivos como ajenos, compara en memoria la dirección de cada señal con las de los vinculados con tu móvil y las de los que has añadido desde la app, también si son móviles u ordenadores. Puede fallar e incluir algo tuyo, y la estimación de personas no hace esa distinción. Solo escucha mientras ves Radar, y hasta diez segundos después de apagar la capa o de pasar a otra pantalla de la app; al salir de la app, para en el acto. Verlo no guarda nada de esos dispositivos. Solo si empiezas un censo se guardan sus recuentos, que también pueden incluir lo tuyo.",
          "<b>Tus dispositivos vinculados, si das el permiso «Dispositivos cercanos».</b> La app lee la lista de dispositivos vinculados con tu móvil para que elijas cuáles quieres encontrar. También la lee al abrir Mis cosas, Radar o la ficha de algo con Bluetooth, para escuchar los que elegiste y quitar los que ya no valen; durante un censo o con «Entorno anónimo», para reconocer los tuyos; y para el aviso si se aleja. Mientras ves esas pantallas, y hasta diez segundos después si pasas a otra de la app, escucha los que elegiste y puede conectarse a ellos para medir su señal. Radar los enseña por su nombre, muy cerca, cerca o lejos; no dice hacia qué lado. De los ya vinculados, la app solo muestra los que Android identifica como accesorios: audio y vídeo, relojes, periféricos y salud. Lo demás solo entra si lo añades tú desde la app, y nunca si Android lo identifica como móvil u ordenador. Esa identificación puede ser incompleta.",
          "<b>Objetos que añades desde la app (desde la versión 1.2, con Android 13 o posterior).</b> Con «Añadir objeto», Android te enseña los dispositivos Bluetooth cercanos con nombre y tú eliges uno, por ejemplo una etiqueta para las llaves. La app no ve esa lista, solo lo que eliges, e intenta vincularlo con tu móvil. Es solo para objetos: la app rechaza lo que Android identifica como móvil u ordenador, aunque esa identificación puede ser incompleta. Al buscar algo que has añadido así, o al abrir su ficha, la app se conecta a ello y, si lo permite, puedes hacerlo sonar. Android puede necesitar la ubicación del móvil encendida para añadir un objeto; la app solo comprueba si está encendida, no lee dónde estás.",
          "<b>Aviso si se aleja, si lo activas (desde la versión 1.2).</b> La app se mantiene conectada por Bluetooth a los objetos Bluetooth que elijas y te avisa si se pierde su señal. Funciona también en segundo plano, con la app cerrada o la pantalla apagada. Mientras está activo, una notificación lo indica y te deja pararlo. La app no guarda un historial de avisos ni dónde se perdió la señal.",
          "<b>Etiquetas NFC, si las usas (desde la versión 1.2).</b> La app lee las etiquetas que acercas al móvil mientras ves Mis cosas o la ficha de una caja, de una cosa o de un objeto Bluetooth. En Radar, solo con algo abierto encima, como «Añadir». Además, desde la versión 1.4.4, si acercas una etiqueta grabada por Findorum con el móvil desbloqueado, Android abre la app y le pasa el código de esa etiqueta, aunque estés en otra pantalla o la app esté cerrada. Con las demás etiquetas no. Cuando se lo pides, graba en ellas un código al azar, sin nombres ni datos tuyos. No guarda el número de serie de la etiqueta.",
          "<b>Objetos Bluetooth cerca de un sitio (desde la versión 1.2).</b> Al acercar la etiqueta de una caja que tiene sitio, la app apunta cuáles de los objetos Bluetooth que elegiste parecen estar cerca. Es una pista, no una posición exacta. Verlos en Radar no apunta ningún sitio.",
          "<b>Fotos, si las añades (desde la versión 1.3).</b> Puedes poner una a cada caja y a cada cosa. La hace la app de cámara de tu móvil o la eliges en el selector de Android; Findorum no ve el resto de tus fotos. Guarda una copia reducida, sin la ubicación ni otros metadatos. La foto recién hecha pasa por un archivo temporal, que puede llevar la ubicación si tu cámara la añade; la app no la usa y borra ese archivo al terminar o, si se cerró antes, al volver a abrirla. Tu app de cámara puede guardar además su propia copia, que Findorum no controla ni borra.",
          "<b>Préstamos, si los apuntas (desde la versión 1.3).</b> Puedes anotar que has prestado una cosa, a quién y desde qué día. El nombre es opcional, lo escribes tú y puede ser un apodo. La app no accede a tus contactos ni avisa a esa persona. Si la cosa va unida a un objeto Bluetooth, mientras esté prestada su aviso queda en pausa, no sale en Radar y no se apunta cerca de qué sitio se oye. La última vez que se detectó sí se sigue guardando.",
          "<b>Unir una cosa y su Bluetooth (desde la versión 1.4).</b> Puedes decir qué objeto Bluetooth lleva cada cosa, para tenerlo todo en una sola ficha. Lo eliges tú; la app no lo deduce.",
          "<b>Ropa (piloto), si la usas (desde la versión 1.3).</b> La app propone conjuntos con las prendas que apuntas y el tiempo que eliges: calor, suave o frío. Lo hace en tu móvil, con reglas fijas y sin inteligencia artificial. No consulta la previsión del tiempo.",
          "<b>Copia del inventario, si la haces (desde la versión 1.3).</b> La app crea un archivo cifrado con la contraseña que eliges y lo guarda donde tú digas. No guarda la contraseña: sin ella, la copia no se puede abrir. Para restaurarla, lee solo el archivo que eliges, y su contenido reemplaza todo el inventario que tengas.",
        ],
        after: [
          "Para el Bluetooth usa el permiso «Dispositivos cercanos» de Android. Para el aviso necesita además permiso para enviarte notificaciones, que se pide al activarlo si aún no lo tiene. Los permisos para usar NFC, vibrar y mantener el aviso en segundo plano los concede Android sin preguntarte.",
          "Las versiones 1.3 y 1.4 no añaden permisos. Para las fotos, la app no pide permiso de cámara ni acceso a tu galería: usa la app de cámara y el selector de Android.",
          "La app no pide ni lee tu ubicación. Todo esto funciona en tu móvil, sin internet.",
        ],
      },
      {
        h: "A qué datos de tu móvil accede",
        p: [
          "Acceder no es enviar. La app lee estos datos y los usa dentro del propio móvil; no los envía al desarrollador ni a nadie, y no tiene permiso de internet. Del móvil solo puede salir lo que tú exportes.",
        ],
        list: [
          "<b>Dispositivos Bluetooth vinculados o añadidos desde la app:</b> nombre, dirección, clase de aparato, tipo de Bluetooth, señal y si están vinculados o conectados. La app usa la dirección solo en memoria.",
          "<b>Señales Bluetooth de alrededor:</b> lo que se explica arriba, en un censo o con «Entorno anónimo». Al escuchar los objetos que elegiste, Android entrega también las demás señales; la app descarta en el acto las que no son de ellos.",
          "<b>Etiquetas NFC que acercas:</b> lo que llevan grabado, para saber si son de Findorum, y si se puede grabar en ellas.",
          "<b>Fotos y archivos que tú eliges:</b> la foto que haces o escoges y la copia que quieres restaurar.",
          "<b>Estado del móvil:</b> si el Bluetooth, el NFC y la ubicación están encendidos, si la app puede enviarte notificaciones, el idioma, la hora y la zona horaria. De la ubicación solo mira si está encendida, no dónde estás.",
        ],
        after: ["Lo que se queda guardado está en «Qué se guarda en tu móvil»; el resto se usa en el momento y se descarta."],
      },
      {
        h: "Qué se guarda en tu móvil",
        list: [
          "De los censos que haces: cuántas personas se estiman, cuántos dispositivos hay de cada tipo y de algunos fabricantes y a qué hora; cuándo empezó, se pausó y terminó cada censo, y con qué ajustes. Es lo único que se guarda de los dispositivos ajenos.",
          "Lo que escribes: el nombre de un lugar, su aforo y cuánta gente contaste.",
          "De los objetos Bluetooth que eliges: el nombre que muestra el móvil, la última vez que se detectaron, si fue por anuncio Bluetooth o por conexión y cuáles tienen el aviso activado. Ese nombre puede incluir el de una persona si el dispositivo se llama así. De los que añades desde la app, también el número que Android da a esa asociación. La app no guarda su dirección Bluetooth; la de los añadidos desde la app la conserva Android con la asociación, hasta que los quites.",
          "De lo que apuntas en Mis cosas: los nombres, cantidades, notas y sitios que escribes, en qué caja guardaste cada cosa y cuándo, qué objeto Bluetooth lleva, si lo unes, el código de cada etiqueta y la última vez que acercaste la de cada caja.",
          "Cerca de qué sitio se oyó cada objeto Bluetooth al acercar la etiqueta de una caja, y cuándo. Solo se guarda la última vez, no un historial.",
          "De las fotos (desde la versión 1.3): la copia reducida de cada una.",
          "De los préstamos (desde la versión 1.3): desde qué día y a quién, si lo escribes. No hay historial de préstamos.",
          "De Ropa (piloto) (desde la versión 1.3): el tipo, el color y el abrigo de cada prenda, y su nombre, si lo escribes. No se guardan los conjuntos propuestos.",
          "Tus ajustes de la app, como cada cuánto se toma una muestra o si «Entorno anónimo» está encendido.",
        ],
      },
      {
        h: "Con quién se comparte",
        p: [
          "Con nadie, salvo lo que tú exportes: un censo o el inventario, en un archivo CSV, o la copia cifrada del inventario (desde la versión 1.3). El archivo se crea donde tú elijas y no pasa por ningún servidor del desarrollador. Si eliges un servicio en la nube, ese servicio lo tratará según sus condiciones. El archivo de un censo no lleva nombres ni direcciones de dispositivos, pero el lugar, la hora y un recuento pequeño pueden revelar algo de personas concretas. El del inventario dice qué tienes y dónde lo guardas; no lleva fotos, préstamos, objetos Bluetooth ni ropa.",
          "La copia del inventario lleva lo que has escrito en él, en qué caja está cada cosa y desde cuándo, los códigos de las etiquetas y la última vez que acercaste la de cada caja. También los préstamos, con el nombre que hayas puesto, y el nombre del objeto Bluetooth unido a cada cosa, esté prestada o no. No lleva las fotos, la ropa, los censos ni la lista de objetos Bluetooth.",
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
          "Hasta que los borres. Puedes borrar cada censo, todos los censos, cada lugar (sus censos se quedan, sin lugar), cada caja (sus cosas se quedan, sin caja), cada cosa, cada foto, cada prenda y los objetos Bluetooth, uno a uno o todos. Un sitio del inventario desaparece cuando ya no tiene cajas. En Ajustes, «Borrar todos los datos» borra de una vez los censos, los lugares, el inventario con sus fotos y préstamos, la ropa y los objetos Bluetooth; tus ajustes se mantienen. Si hay un censo en marcha, termínalo antes: hasta entonces no se borra nada.",
          "Una foto se borra al quitarla o cambiarla, al borrar su caja o su cosa y al restaurar una copia. Mientras puedas deshacer ese cambio, el archivo sigue en el móvil; desaparece con el siguiente cambio del inventario, al salir de esa pantalla o, si la app se cerró antes, al volver a abrirla. Un préstamo se borra al marcar la cosa como devuelta, al guardarla en una caja o al borrarla.",
          "Qué objeto Bluetooth lleva cada cosa se guarda hasta que lo separes o lo cambies, borres la cosa, elijas «Dejar de usar este Bluetooth», borres todos los objetos o todos los datos, o restaures una copia, que trae los suyos. Si solo lo desmarcas en la lista de vinculados, la cosa sigue recordando su nombre.",
          "Al quitar un objeto Bluetooth, o al borrarlo todo, su aviso se apaga y también se borra, igual que el último sitio donde se oyó. Si lo añadiste desde la app, se quita además su asociación en Android. Si quedó vinculado, el vínculo sigue en los ajustes de Bluetooth del móvil, donde puedes quitarlo. El código grabado en una etiqueta NFC se queda en ella; sin la app no dice nada.",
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
      "<b>In short.</b> The app stores its data on your phone. It has no internet permission, accounts, ads or analytics tools, and it does not ask for location permission. To work, it reads some data on the phone, such as Bluetooth signals, but it does not send it. The developer receives neither what the app reads nor what you store in it.",
    ],
    sections: [
      {
        h: "What the app uses",
        list: [
          "<b>My things.</b> From version 1.4 it is the list of everything of yours: what you note (things, boxes and places) and the Bluetooth items you choose. In earlier versions they were on two screens: “My inventory” and “Bluetooth items” (up to 1.2, “My things”). On this page, “inventory” is what you note, and a “box” is anywhere you keep things, such as a drawer or a cupboard.",
          "<b>Bluetooth signals around you, if you run a census or turn on “Anonymous nearby”</b> (up to version 1.3, also when you open Radar). They are used to estimate how many people are around and, from version 1.4, to say how many devices are heard. From each signal the app uses the Bluetooth address, the strength and what the device announces: manufacturer codes, kind of device, services and whether it carries a name, but not which one. To avoid counting the same device twice, it turns its address into a code with a random key, different for each scan. All of that happens only in the phone’s memory: the address, the code, the key and the name are not stored. The data of each device is discarded at most two minutes after it is last heard, and all of it when the scan stops.",
          "<b>Anonymous nearby (from version 1.4).</b> It is a layer of Radar that is off until you turn it on; if you leave it on, it listens again when you open Radar. It shows each device heard around you as a grey dot with no name, at an approximate distance and with no direction (in version 1.4.0, only how many are heard very close, close and far). It also shows how many there are, how many people are estimated and how much that estimate has changed in five minutes. It does not show names, types or brands, and it does not let you choose or find a device. So as not to count your devices as someone else’s, it compares in memory the address of each signal with those of the devices paired with your phone and the ones you added from the app, including phones and computers. It can fail and include something of yours, and the estimate of people does not make that distinction. It only listens while you are viewing Radar, and for up to ten seconds after you turn the layer off or move to another screen of the app; when you leave the app, it stops at once. Viewing it stores nothing about those devices. Only if you start a census are its counts stored, and they may also include your own devices.",
          "<b>Your paired devices, if you grant the “Nearby devices” permission.</b> The app reads the list of devices paired with your phone so you can choose which ones to find. It also reads it when you open My things, Radar or the page of something with Bluetooth, to listen for the ones you chose and remove the ones that are no longer suitable; during a census or with “Anonymous nearby” on, to recognise your own; and for the alert if it moves away. While you view those screens, and for up to ten seconds after you move to another one in the app, it listens for the ones you chose and may connect to them to measure their signal. Radar shows them by name as very close, close or far; it does not say which way. Of the devices already paired, the app only shows those Android identifies as accessories: audio and video, watches, peripherals and health. Anything else only gets in if you add it yourself from the app, and never if Android identifies it as a phone or a computer. That identification may be incomplete.",
          "<b>Items you add from the app (from version 1.2, on Android 13 or later).</b> With “Add item”, Android shows you nearby Bluetooth devices that have a name and you choose one, for example a tag for your keys. The app does not see that list, only what you choose, and tries to pair it with your phone. It is for items only: the app rejects anything Android identifies as a phone or a computer, although that identification may be incomplete. When you look for something you added this way, or open its page, the app connects to it and, if it allows it, you can make it ring. Android may need the phone’s location to be on to add an item; the app only checks whether it is on, it does not read where you are.",
          "<b>Alert if it moves away, if you turn it on (from version 1.2).</b> The app stays connected over Bluetooth to the Bluetooth items you choose and alerts you if their signal is lost. It also works in the background, with the app closed or the screen off. While it is on, a notification shows it and lets you stop it. The app does not keep a history of alerts or where the signal was lost.",
          "<b>NFC tags, if you use them (from version 1.2).</b> The app reads the tags you hold to your phone while you view My things or the page of a box, a thing or a Bluetooth item. In Radar, only with something open on top, such as “Add”. Also, from version 1.4.4, if you hold your unlocked phone to a tag written by Findorum, Android opens the app and passes it that tag’s code, even if you are on another screen or the app is closed. Other tags do not do this. When you ask it to, it writes a random code on them, with no names or personal data. It does not store the tag’s serial number.",
          "<b>Bluetooth items near a place (from version 1.2).</b> When you scan the tag of a box that has a place, the app notes which of the Bluetooth items you chose seem to be nearby. It is a hint, not an exact position. Viewing them in Radar does not note any place.",
          "<b>Photos, if you add them (from version 1.3).</b> You can add one to each box and each thing. Your phone’s camera app takes it, or you choose one in Android’s picker; Findorum does not see your other photos. It keeps a smaller copy, without the location or other metadata. A photo you have just taken goes through a temporary file, which may carry the location if your camera adds it; the app does not use it and deletes that file when it finishes or, if it was closed first, when you open it again. Your camera app may also keep its own copy, which Findorum does not control or delete.",
          "<b>Loans, if you note them (from version 1.3).</b> You can note that you have lent a thing, to whom and since what day. The name is optional, you type it yourself and it can be a nickname. The app does not access your contacts or notify that person. If the thing is linked to a Bluetooth item, while it is on loan its alert is paused, it does not appear in Radar and the app does not note which place it is heard near. The last time it was detected is still stored.",
          "<b>Linking a thing and its Bluetooth (from version 1.4).</b> You can say which Bluetooth item each thing carries, to have both on a single page. You choose it; the app does not work it out.",
          "<b>Clothes (trial), if you use it (from version 1.3).</b> The app suggests outfits from the garments you enter and the weather you choose: hot, mild or cold. It does this on your phone, with fixed rules and without artificial intelligence. It does not look up the weather forecast.",
          "<b>Inventory backup, if you make one (from version 1.3).</b> The app creates a file encrypted with the password you choose and saves it wherever you say. It does not keep the password: without it, the backup cannot be opened. To restore it, the app reads only the file you choose, and its contents replace your whole current inventory.",
        ],
        after: [
          "For Bluetooth, it uses Android’s “Nearby devices” permission. The alert also needs permission to send you notifications, which is requested when you turn it on if the app does not have it yet. Android grants the permissions to use NFC, vibrate and keep the alert running in the background without asking you.",
          "Versions 1.3 and 1.4 add no permissions. For photos, the app does not ask for camera permission or access to your gallery: it uses your camera app and Android’s picker.",
          "The app does not request or read your location. All of this works on your phone, without internet.",
        ],
      },
      {
        h: "What data on your phone it accesses",
        p: [
          "Accessing is not sending. The app reads this data and uses it on the phone itself; it does not send it to the developer or anyone else, and it has no internet permission. Only what you export can leave the phone.",
        ],
        list: [
          "<b>Bluetooth devices paired or added from the app:</b> name, address, class of device, type of Bluetooth, signal and whether they are paired or connected. The app only uses the address in memory.",
          "<b>Bluetooth signals around you:</b> as explained above, in a census or with “Anonymous nearby” on. When listening for the items you chose, Android also delivers the other signals; the app discards at once the ones that are not theirs.",
          "<b>NFC tags you hold to the phone:</b> what is written on them, to know whether they are Findorum’s, and whether they can be written to.",
          "<b>Photos and files you choose:</b> the photo you take or pick and the backup you want to restore.",
          "<b>Phone status:</b> whether Bluetooth, NFC and location are on, whether the app can send you notifications, the language, the time and the time zone. For location, it only checks whether it is on, not where you are.",
        ],
        after: ["What is kept is listed under “What is stored on your phone”; the rest is used at that moment and discarded."],
      },
      {
        h: "What is stored on your phone",
        list: [
          "From the censuses you run: how many people are estimated, how many devices there are of each type and of some manufacturers and at what time; when each census started, paused and ended, and with which settings. It is the only thing stored about other people’s devices.",
          "What you type: the name of a place, its capacity and how many people you counted.",
          "For the Bluetooth items you choose: the name shown by your phone, when they were last detected, whether they were detected through a Bluetooth advertisement or a connection, and which ones have the alert turned on. That name may include a person’s name if the device is named after them. For those you add from the app, also the number Android gives to that association. The app does not store their Bluetooth address; for those added from the app, Android keeps it with the association until you remove them.",
          "From what you note in My things: the names, quantities, notes and places you type, which box you put each thing in and when, which Bluetooth item it carries, if you link one, each tag’s code and the last time you scanned each box’s tag.",
          "Which place each Bluetooth item was heard near when you scanned a box’s tag, and when. Only the last time is stored, not a history.",
          "From photos (from version 1.3): the smaller copy of each one.",
          "From loans (from version 1.3): since what day and to whom, if you type it. There is no loan history.",
          "From Clothes (trial) (from version 1.3): the type, colour and warmth of each garment, and its name, if you type one. Suggested outfits are not stored.",
          "Your app settings, such as how often a sample is taken or whether “Anonymous nearby” is on.",
        ],
      },
      {
        h: "Who it is shared with",
        p: [
          "Nobody, except for what you export: a census or the inventory, as a CSV file, or the encrypted inventory backup (from version 1.3). The file is created wherever you choose and does not go through any server of the developer. If you choose a cloud service, that service will handle it under its own terms. A census file contains no device names or addresses, but the place, the time and a small count can reveal something about specific people. The inventory file says what you have and where you keep it; it contains no photos, loans, Bluetooth items or clothes.",
          "The inventory backup contains what you typed in it, which box each thing is in and since when, the tags’ codes and the last time you scanned each box’s tag. It also contains loans, with the name you entered, and the name of the Bluetooth item linked to each thing, on loan or not. It does not contain photos, clothes, censuses or the list of Bluetooth items.",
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
          "Until you delete it. You can delete each census, all censuses, each place (its censuses are kept, without a place), each box (its things are kept, without a box), each thing, each photo, each garment and the Bluetooth items, one by one or all of them. A place in the inventory disappears once it has no boxes. In Settings, “Delete all data” deletes censuses, places, the inventory with its photos and loans, clothes and Bluetooth items in one go; your settings are kept. If a census is running, finish it first: until then nothing is erased.",
          "A photo is deleted when you remove or change it, when you delete its box or thing, and when you restore a backup. While you can still undo that change, the file stays on the phone; it goes with the next change to the inventory, when you leave that screen or, if the app was closed first, when you open it again. A loan is deleted when you mark the thing as returned, put it in a box or delete it.",
          "Which Bluetooth item each thing carries is kept until you unlink or change it, delete the thing, choose “Stop using this Bluetooth”, erase all items or all data, or restore a backup, which brings its own. If you only untick it in the list of paired devices, the thing still remembers its name.",
          "When you remove a Bluetooth item, or delete everything, its alert is turned off and deleted too, and so is the last place it was heard near. If you added it from the app, its association in Android is also removed. If it was paired, the pairing stays in the phone’s Bluetooth settings, where you can remove it. The code written on an NFC tag stays on it; without the app it means nothing.",
          "Uninstalling the app deletes everything it stores on your phone. Neither that nor “Delete all data” touches the files you exported, such as the CSV or the inventory backup, or the photos in your gallery; if you want to delete those, you have to do it yourself. Bluetooth pairings and the codes on NFC tags also stay.",
        ],
      },
      { h: "Children", p: ["The app is not directed at children."] },
      { h: "Google Play", p: ["Google handles download data under its own policy and may give the developer statistics and crash reports."] },
      { h: "Changes", p: ["If the app starts using other data, this page will be updated before that version is published."] },
    ],
  },
};
