/**
 * Konfiguration für den Adventskalender
 * -------------------------------------
 * Hier kannst du Titel, Jahr, Reihenfolge, Icons und alle 24 Guten-Morgen-Nachrichten
 * für deine Ehefrau ganz einfach anpassen.
 *
 * Tipps zum Bearbeiten:
 * - Behalte die Anführungszeichen ("...") und Kommas am Zeilenende bei.
 * - Für einen Absatz innerhalb einer Nachricht nutze \n\n.
 * - Das Feld `title` pro Tür ist optional.
 * - `icon`: Weihnachts-Unicode-Zeichen, das im Popup in der Kopfzeile erscheint.
 * - `fact`: "Dato del día" auf Spanisch (2–3 Sätze, Weihnachten in Lateinamerika).
 */

window.ADVENT_CONFIG = {
  year: 2026,
  title: "Für dich im Advent",
  subtitle: "24 Guten-Morgen-Grüße voller Liebe",
  // true  = fest gemischte Reihenfolge im Tannenbaum (zum Suchen)
  // false = Türen 1 bis 24 der Reihe nach von oben nach unten
  shuffleDoors: true,

  doors: {
    1: {
      title: "Guten Morgen, mein Goldschatz",
      message:
        "Guten Morgen, mein Lieblingsmensch. Der Dezember beginnt – und mein schönstes Geschenk bist Du! Te amo mi todo :) \n\n Gutschein: Fußmassage heute Abend!",
      icon: "🎄",
      fact:
        "En Colombia la Navidad empieza muy temprano: el 7 de diciembre se celebra el Día de las Velitas. Familias enteras encienden velas y faroles de papel en honor a la Inmaculada Concepción. Esa noche marca oficialmente el inicio de la temporada navideña."
    },
    2: {
      title: "Guten Morgen, mi pipa rica del cielo",
      message:
        "Guten Morgen! Ich hoffe, du hast wunderschön geschlafen und hattest süße Träume. Viel Spaß bei Koreanisch. Denk bitte heute kurz daran, wie sehr ich dich liebe :) \n\nGutschein: Crêpes auf dem Weihnachtsmarkt!",
      icon: "🕯️",
      fact:
        "Del 16 al 24 de diciembre, los colombianos rezan la Novena de Aguinaldos alrededor del pesebre. Las oraciones se mezclan con villancicos, maracas y alimentos típicos. El texto fue escrito en el siglo XVIII por el fraile ecuatoriano Fernando de Jesús Larrea."
    },
    3: {
      title: "Guten Morgen, tuta del cielo",
      message:
        "Guten Morgen, meine wunderschöne esposita. Egal wie anstrengend der Tag wird: Am Ende gehören wir zwei wieder zusammen kuschelig auf dem Sofa.\n\nGutschein: Brettspiel deiner Wahl spielen!",
      icon: "⭐",
      fact:
        "En muchos hogares colombianos el Niño Dios, y no Santa Claus, trae los regalos la noche del 24 de diciembre. Por eso los niños le escriben cartas y esperan a que lo coloquen en el pesebre. La costumbre se relaciona con la tradición de representar el nacimiento en casa."
    },
    4: {
      title: "Guten Morgen, mein Engel",
      message:
        "Guten Morgen, mein Schatz. Draußen ist es kalt, aber mit dir an meiner Seite fühlt sich selbst der graueste Morgen nach casita rica an.\n\nGutschein: Rückenmassage!",
      icon: "🎁",
      fact:
        "La natilla y los buñuelos son el dúo clásico de la Navidad colombiana. La natilla se prepara con leche, panela y fécula de maíz; los buñuelos son bolas de queso fritas. Ambos llegaron en la época colonial y hoy son imprescindibles en las novenas."
    },
    5: {
      title: "Guten Morgen, mi todo",
      message:
        "Guten Morgen! Nur noch einmal schlafen bis Nikolaus – Danke, dass es dich gibt :). Ich freue mich auf die Parade heute am Jungernstieg. \n\nGutschein: Kuss der wahren Liebe!",
      icon: "❄️",
      fact:
        "En Medellín, el alumbrado navideño transforma el río y los parques en un espectáculo de millones de luces. La tradición comenzó hace más de medio siglo y atrae a visitantes de todo el país. National Geographic lo ha contado entre los mejores alumbrados del mundo."
    },
    6: {
      title: "Guten Morgen zum Nikolaus",
      message:
        "Guten Morgen und frohen Nikolaus, mi tuta rica. Du bist süßer als jede Schokolade und machst mein Leben jeden Tag etwas schöner.\n\nGutschein: Schokolade aus Kolumbien!",
      icon: "🍫",
      fact:
        "En Colombia, el pesebre se arma en casa con figuras, paisajes y mucho cariño. La figura del Niño Dios suele guardarse hasta la medianoche del 24 de diciembre. Entonces se le canta el arrullo y se lo acuesta en el pesebre."
    },
    7: {
      title: "Guten Morgen, mein Glück",
      message:
        "Guten Morgen, mein Schatz. Danke für alles! Hab heute einen richtig schönen Tag! \n\nGutschein: Chinesicher Chor!",
      icon: "🔔",
      fact:
        "En Venezuela, diciembre suena a gaita zuliana, aguinaldos y parrandas. Las parrandas son grupos que recorren las calles cantando serenatas navideñas. La gaita, nacida en el Zulia, se ha convertido en la banda sonora de la Navidad venezolana."
    },
    8: {
      title: "Guten Morgen, amore mio",
      message:
        "Guten Morgen! Selbst cansadita por las mañanas bist du für mich der schönste Mensch der Welt. Starte ganz entspannt in deinen Tag.\n\nGutschein: Brettspiel deiner Wahl spielen!",
      icon: "🧦",
      fact:
        "En México, las Posadas se celebran del 16 al 24 de diciembre. Los peregrinos cantan para pedir posada, como María y José en Belén. Después de la piñata, el ponche y los tamales, la fiesta continúa en cada barrio."
    },
    9: {
      title: "Guten Morgen, esposita",
      message:
        "Guten Morgen, mein ein und alles. Ich schicke dir eine feste Umarmung für die Hosentasche – hol sie dir heute jederzeit raus, wenn du sie brauchst.\n\nGutschein: Crêpes auf dem Weihnachtsmarkt!",
      icon: "✨",
      fact:
        "El 28 de diciembre, Día de los Inocentes, es en Colombia una jornada de bromas conocidas como inocentadas. La tradición recuerda a los niños de Belén y con el tiempo se volvió un día de humor. Frases como «¡Caíste por inocente!» se repiten en todo el país."
    },
    10: {
      title: "Guten Morgen, Lieblingsmensch",
      message:
        "Guten Morgen! Schon zehn Türchen geöffnet – und ich freue mich immer noch jeden Morgen aufs Neue, dass ich mit dir aufwachen darf.\n\nGutschein: Rückenmassage!",
      icon: "🎶",
      fact:
        "La Misa del Gallo se celebra en Nochebuena, tradicionalmente a medianoche del 24 al 25 de diciembre. Su nombre viene de la leyenda de un gallo que cantó para anunciar el nacimiento de Jesús. En Colombia, muchas parroquias la adelantan a la tarde."
    },
    11: {
      title: "Guten Morgen, mein ein und alles",
      message:
        "Guten Morgen, meine Liebe. Bei dir kann ich einfach ich selbst sein – danke für deine Wärme und deine Liebe.\n\nGutschein: Schokolade aus Kolumbien!",
      icon: "🌟",
      fact:
        "En Colombia, el aguinaldo también es el regalo o dulce que se comparte en las novenas. Los niños participan cantando, tocando maracas o representando personajes del pesebre. Más que una oración, la novena es un encuentro familiar."
    },
    12: {
      title: "Guten Morgen zur Halbzeit",
      message:
        "Guten Morgen, mein Schatz. Halbzeit im Advent! Ich freue mich auf den Tag zusammen mit dir beim Tierheim.\n\nGutschein: Kuss der wahren Liebe!",
      icon: "🎊",
      fact:
        "En Perú, el 24 de diciembre se realiza el Santuranticuy, la «venta de santos», en la Plaza Mayor del Cusco. Artesanos de todo el país llevan figuras religiosas, nacimientos y artesanías. La feria es Patrimonio Cultural de la Nación desde 2009."
    },
    13: {
      title: "Guten Morgen, tuta rica",
      message:
        "Guten Morgen! Falls dich heute jemand fragt, wer hier der wunderbarste Mensch im Raum ist: Du bist es. Immer. Danke, dass es dich gibt 🐰\n\nGutschein: Fußmassage!",
      icon: "🍬",
      fact:
        "En Chile, a Santa Claus se lo conoce como el Viejito Pascuero. El nombre viene de llamar «Pascua» a la Navidad y se popularizó a comienzos del siglo XX. Las familias esperan su llegada la medianoche del 24 de diciembre y abren los regalos juntos."
    },
    14: {
      title: "Guten Morgen, mein Ein und Alles",
      message:
        "Guten Morgen, mein Schatz. Dein Lachen ist das schönste Geräusch der Welt – ich hoffe, du hast heute ganz viele Gründe zum Lächeln. Te amo 😊\n\nGutschein: Crêpes auf dem Weihnachtsmarkt!",
      icon: "🧸",
      fact:
        "La lechona tolimense y los tamales son parte de la mesa navideña en Colombia. La lechona es cerdo relleno de arroz, arvejas y especias, cocinado lentamente. Cada región tiene su propio sabor: en el Pacífico, por ejemplo, brilla el manjar blanco."
    },
    15: {
      title: "Guten Morgen, pipa del cielo",
      message:
        "Guten Morgen! Heute wird ein richtig schöner Tag mit Metalchorprobe heute Abend :) Das wird klasse werden!\n\nGutschein: Rückenmassage!",
      icon: "🕊️",
      fact:
        "El canelazo es una bebida caliente de aguardiente, canela y panela que acompaña las noches frías de diciembre en Colombia. Se sirve en novenas y reuniones de Nochebuena, sobre todo en los Andes. Su aroma se ha vuelto tan navideño como los villancicos."
    },
    16: {
      title: "Guten Morgen, mein Honigkuchenschnittchen",
      message:
        "Guten Morgen, meine wundervolle tuta del cielo. Danke für all die kleinen Dinge, die du jeden Tag tust – ich sehe sie und ich liebe dich dafür.\n\nGutschein: Brettspiel deiner Wahl spielen!",
      icon: "🌙",
      fact:
        "En Colombia, la Navidad se extiende hasta el 6 de enero, Día de los Reyes Magos. En muchas ciudades hay cabalgatas con Melchor, Gaspar y Baltasar. Ese día marca el final de la temporada y se recogen los adornos."
    },
    17: {
      title: "Guten Morgen, mein Goldschatz",
      message:
        "Guten Morgen! In einer Woche ist Weihnachten, und mein größter Wunsch ist längst erfüllt: Hand in Hand mit dir durchs Leben zu gehen.\n\nGutschein: Schokolade aus Kolumbien!",
      icon: "💫",
      fact:
        "En Ecuador y Venezuela también se reza la Novena de Aguinaldos del 16 al 24 de diciembre. Su origen se atribuye al franciscano Fernando de Jesús Larrea, nacido en Quito. En Venezuela, las misas de aguinaldo se celebran de madrugada."
    },
    18: {
      title: "Guten Morgen, meine Liebste",
      message:
        "Guten Morgen! Ich wollte dir heute einfach nur sagen: Du machst mich jeden Tag ein bisschen glücklicher. Ich bin so stolz auf dich. So glücklich, dass ich dich habe!\n\nGutschein: Kuss der wahren Liebe!",
      icon: "🎀",
      fact:
        "En Colombia, el villancico «Mi burrito sabanero» se canta en novenas y parrandas. Su ritmo alegre lo ha convertido en uno de los favoritos de la Navidad latinoamericana. Junto a «Los peces en el río», anima las reuniones familiares."
    },
    19: {
      title: "Guten Morgen, mein Herz",
      message:
        "Guten Morgen, mein Schatz. Ich freue mich so sehr darauf dich heute im wunderschönen Hochzeits-Outfit sehen zu können. Du wirst sooo schön aussehen!\n\nGutschein: Fußmassage auf der Hochzeit!",
      icon: "💝",
      fact:
        "El arrullo al Niño Dios es una de las escenas más tiernas de la Nochebuena colombiana. La familia se reúne alrededor del pesebre y canta mientras mece la figura. Representa el cuidado y la protección que se le da al recién nacido."
    },
    20: {
      title: "Guten Morgen, mein Engelchen",
      message:
        "Guten Morgen! Ein Kuss für deine Stirn, ein Lächeln für deinen Tag und mein ganzes Herz – für immer für dich. Te amo!\n\nGutschein: Eine Ganzkörper-Umarmung!",
      icon: "🍪",
      fact:
        "En Guatemala, la Nochebuena se celebra con tamales y ponche de frutas. Las posadas y los nacimientos llenan las calles de luces y villancicos. El tamal, envuelto en hojas de plátano, es el símbolo de la cena familiar."
    },
    21: {
      title: "Guten Morgen am kürzesten Tag",
      message:
        "Guten Morgen, meine Liebe. Heute ist der kürzeste Tag des Jahres – aber du bringst sowieso an jedem einzelnen Tag Licht in mein Leben. Mi todo!\n\nGutschein: Brettspiel deiner Wahl spielen!",
      icon: "🌠",
      fact:
        "El 21 de diciembre es el solsticio de invierno en el hemisferio norte, el día más corto del año. En Colombia, aunque diciembre es cálido en muchas regiones, la Navidad se celebra con luces y canciones. En los Andes, el frío invita a tomar canelazo."
    },
    22: {
      title: "Guten Morgen, meine pipa rica del cielo",
      message:
        "Guten Morgen, mein Schatz. Atme heute tief durch und lass die Vorweihnachtsruhe einziehen. Ich freue mich jetzt schon auf heute Abend mit dir.\n\nGutschein: Rückenmassage!",
      icon: "🛷",
      fact:
        "Las parrandas navideñas son fiestas callejeras muy populares en Colombia. Se mezclan cumbia, vallenato y salsa con villancicos y baile hasta altas horas. También se celebran en Venezuela, donde los parranderos recorren las casas cantando."
    },
    23: {
      title: "Guten Morgen, fast Weihnachten",
      message:
        "Guten Morgen, meine Liebste. Morgen ist es so weit! Danke, dass jeder Tag mit dir sich ein kleines bisschen nach Festtag anfühlt.\n\nGutschein: Schokolade aus Kolumbien!",
      icon: "⏳",
      fact:
        "La cuenta regresiva llega a su fin: en Colombia, la familia se reúne el 24 de diciembre para la última novena. Se cantan los gozos y se prepara la mesa con natilla y buñuelos. A medianoche, el Niño Dios «nace» en el pesebre."
    },
    24: {
      title: "Guten Morgen & Frohe Weihnachten",
      message:
        "Guten Morgen, meine wundervolle Ehefrau.\n\nFrohe Weihnachten! Du bist mein größtes Glück, mein Zuhause und meine Liebe – heute, an Weihnachten und an jedem Morgen danach.\n\nGutschein: Kuss der wahren Liebe!",
      icon: "🎆",
      fact:
        "En Colombia, la Navidad es ante todo una fiesta familiar. Después de la Misa del Gallo, los regalos aparecen junto al pesebre, traídos por el Niño Dios. Al día siguiente, la alegría continúa con una comida compartida."
    }
  }
};
