(() => {
  const names = { de: "Deutsch", en: "English", es: "Español", fr: "Français" };
  const pageUrl = new URL(location.href);
  const requested = pageUrl.searchParams.get("lang");
  const language = Object.hasOwn(names, requested) ? requested : "de";
  const column = ["en", "es", "fr"].indexOf(language);
  const translations = new Map([
    ["Laudatio", "Opening Tribute", "Discurso de homenaje", "Discours d’hommage"],
    ["Laudatio zur Ausstellung lesen", "Read the Opening Tribute", "Leer el discurso de homenaje", "Lire le discours d’hommage"],
    ["Zum Inhalt springen", "Skip to content", "Saltar al contenido", "Aller au contenu"],
    ["Hauptnavigation", "Main navigation", "Menú principal", "Navigation principale"],
    ["Michael Maria, Startseite", "Michael Maria, home", "Michael Maria, inicio", "Michael Maria, accueil"],
    ["Werke", "Works", "Obras", "Œuvres"],
    ["Galerie", "Gallery", "Galería", "Galerie"],
    ["GALERIE", "GALLERY", "GALERÍA", "GALERIE"],
    ["Künstler", "Artist", "Artista", "Artiste"],
    ["Ausstellung", "Exhibition", "Exposición", "Exposition"],
    ["Kontakt", "Contact", "Contacto", "Contact"],
    ["Contemporary Fine Art", "Contemporary Fine Art", "Arte contemporáneo", "Art contemporain"],
    ["Kunst jenseits des Sichtbaren.", "Art beyond the visible.", "Arte más allá de lo visible.", "L’art au-delà du visible."],
    ["Gestempelte und gesprühte Botschaften über Glaube, Hoffnung und Identität.", "Stamped and spray-painted messages about faith, hope and identity.", "Mensajes estampados y pintados con aerosol sobre la fe, la esperanza y la identidad.", "Des messages estampés et peints à l’aérosol sur la foi, l’espoir et l’identité."],
    ["Discover the Art", "Discover the Art", "Descubrir las obras", "Découvrir les œuvres"],
    ["Selected Works", "Selected Works", "Selección de obras", "Sélection d’œuvres"],
    ["THE COLLECTION", "THE COLLECTION", "LA COLECCIÓN", "LA COLLECTION"],
    ["Worte werden zu Bildern. Entdecken Sie Stempeltechnik und Sprühtechnik – Botschaften über Glaube, Hoffnung und Identität, präsentiert in sorgfältig abgestimmten Rahmen.", "Words become images. Discover stamped and spray-painted works about faith, hope and identity, presented in carefully chosen frames.", "Las palabras se convierten en imágenes. Descubra obras estampadas y pintadas con aerosol sobre la fe, la esperanza y la identidad, presentadas en marcos elegidos con cuidado.", "Les mots deviennent des images. Découvrez des œuvres estampées et peintes à l’aérosol sur la foi, l’espoir et l’identité, présentées dans des cadres soigneusement choisis."],
    ["Zur Galerie", "Explore the Gallery", "Ver la galería", "Voir la galerie"],
    ["Stempeltechnik", "Stamp art", "Estampación", "Art du tampon"],
    ["Sprühtechnik", "Spray art", "Pintura con aerosol", "Peinture à l’aérosol"],
    ["The Artist", "The Artist", "El artista", "L’artiste"],
    ["BEHIND THE ART", "BEHIND THE ART", "DETRÁS DE LA OBRA", "DERRIÈRE L’ŒUVRE"],
    ["Michael Maria ist ein zeitgenössischer Künstler, dessen Arbeiten von persönlichen Erfahrungen, spirituellen Fragen und der Suche nach Hoffnung geprägt sind. Seine Bildsprache stellt die Botschaft in den Mittelpunkt: Schrift, Material und Rahmen bilden eine Einheit.", "Michael Maria is a contemporary artist whose work draws on personal experience, spiritual questions and the search for hope. His visual language puts the message first, bringing lettering, materials and framing together.", "Michael Maria es un artista contemporáneo cuya obra nace de experiencias personales, preguntas espirituales y la búsqueda de esperanza. Su lenguaje visual sitúa el mensaje en el centro y reúne la escritura, los materiales y el marco.", "Michael Maria est un artiste contemporain dont le travail est nourri par ses expériences personnelles, ses interrogations spirituelles et sa quête d’espoir. Son langage visuel place le message au premier plan en réunissant le lettrage, la matière et le cadre."],
    ["„Kunst jenseits des Sichtbaren.“", "“Art beyond the visible.”", "«Arte más allá de lo visible».", "« L’art au-delà du visible. »"],
    ["Ausstellungsrückblick", "Exhibition Highlights", "Retrospectiva de la exposición", "Retour sur l’exposition"],
    ["26. Oktober bis 26. November 2026", "October 26 to November 26, 2026", "Del 26 de octubre al 26 de noviembre de 2026", "Du 26 octobre au 26 novembre 2026"],
    ["26. Oktober", "October 26", "26 de octubre", "26 octobre"],
    ["bis", "to", "al", "au"],
    ["26. November 2026", "November 26, 2026", "26 de noviembre de 2026", "26 novembre 2026"],
    ["Presse", "Press", "Prensa", "Presse"],
    ["Presseberichte zur Ausstellung", "Exhibition Press Coverage", "Cobertura de prensa de la exposición", "Revue de presse de l’exposition"],
    ["Pressemitteilung", "Press release", "Comunicado de prensa", "Communiqué de presse"],
    ["Stadt Schwerte", "City of Schwerte", "Ayuntamiento de Schwerte", "Ville de Schwerte"],
    ["23. Oktober 2026", "October 23, 2026", "23 de octubre de 2026", "23 octobre 2026"],
    ["Ausstellung ansehen", "View the Exhibition", "Ver la exposición", "Voir l’exposition"],
    ["Das Ausstellungsplakat", "The Exhibition Poster", "El cartel de la exposición", "L’affiche de l’exposition"],
    ["„Kunst mit Botschaft“ · Glaube, Hoffnung, Schutz.", "“Art with a Message” · Faith, hope, protection.", "«Arte con un mensaje» · Fe, esperanza, protección.", "« L’art porteur d’un message » · Foi, espoir, protection."],
    ["Plakat anklicken und groß ansehen.", "Select the poster to enlarge it.", "Seleccione el cartel para ampliarlo.", "Sélectionnez l’affiche pour l’agrandir."],
    ["Private Inquiries", "Private Inquiries", "Consultas privadas", "Demandes privées"],
    ["GET IN TOUCH", "GET IN TOUCH", "PÓNGASE EN CONTACTO", "PRENDRE CONTACT"],
    ["Für Anfragen zu Kunstwerken, Ausstellungen, Presse und Zusammenarbeit.", "For inquiries about artworks, exhibitions, press and collaborations.", "Para consultas sobre obras, exposiciones, prensa y colaboraciones.", "Pour toute demande concernant les œuvres, les expositions, la presse et les collaborations."],
    ["Impressum", "Legal Notice", "Aviso legal", "Mentions légales"],
    ["Datenschutz", "Privacy", "Privacidad", "Confidentialité"],
    ["Glaube, Hoffnung und göttlicher Schutz. Entdecken Sie die Werke und öffnen Sie jedes Bild für eine größere Ansicht mit Zoomfunktion.", "Faith, hope and divine protection. Explore the works and open any image for a closer look with zoom.", "Fe, esperanza y protección divina. Explore las obras y abra cualquier imagen para verla en detalle con el zoom.", "Foi, espoir et protection divine. Découvrez les œuvres et ouvrez chaque image pour l’observer en détail grâce au zoom."],
    ["Kunsttechniken", "Art techniques", "Técnicas artísticas", "Techniques artistiques"],
    ["Gestempelte Worte. Klare Botschaften auf ausgewählten Papieren.", "Stamped words. Clear messages on carefully selected papers.", "Palabras estampadas. Mensajes claros sobre papeles seleccionados.", "Des mots estampés. Des messages clairs sur des papiers choisis."],
    ["Gesprühte Worte. Ausdrucksstarke Farbe und lebendige Strukturen.", "Spray-painted words. Expressive colors and lively textures.", "Palabras pintadas con aerosol. Colores expresivos y texturas vivas.", "Des mots peints à l’aérosol. Des couleurs expressives et des textures vivantes."],
    ["STEMPELTECHNIK · STAMP ART", "STAMP ART", "ESTAMPACIÓN", "ART DU TAMPON"],
    ["SPRÜHTECHNIK · SPRAY ART", "SPRAY ART", "PINTURA CON AEROSOL", "PEINTURE À L’AÉROSOL"],
    ["SPRÜH- UND STEMPELTECHNIK · SPRAY & STAMP ART", "SPRAY & STAMP ART", "AEROSOL Y ESTAMPACIÓN", "AÉROSOL ET TAMPON"],
    ["Maße (B × H):", "Dimensions (W × H):", "Medidas (ancho × alto):", "Dimensions (l × H) :"],
    ["Maße inkl. Rahmen (B × H):", "Framed dimensions (W × H):", "Medidas con marco (ancho × alto):", "Dimensions avec cadre (l × H) :"],
    ["Zweiteiliges Werk · Maße je Teil inkl. Rahmen (B × H):", "Two-piece work · Framed dimensions per piece (W × H):", "Obra en dos piezas · Medidas de cada pieza con marco (ancho × alto):", "Œuvre en deux parties · Dimensions de chaque partie avec cadre (l × H) :"],
    ["Zur Startseite", "Back to Home", "Volver al inicio", "Retour à l’accueil"],
    ["Interesse an einem Werk?", "Interested in a work?", "¿Le interesa alguna obra?", "Une œuvre vous intéresse ?"],
    ["Kontakt aufnehmen", "Get in touch", "Contactar", "Prendre contact"],
    ["Kunst mit Botschaft", "Art with a Message", "Arte con un mensaje", "L’art porteur d’un message"],
    ["Michael Maria zeigte in der Rathausgalerie gestempelte und gesprühte Werke über Glaube, Hoffnung und Schutz.", "Michael Maria presented stamped and spray-painted works about faith, hope and protection at the Schwerte Town Hall Gallery.", "Michael Maria presentó obras estampadas y pintadas con aerosol sobre la fe, la esperanza y la protección en la galería del Ayuntamiento de Schwerte.", "Michael Maria a présenté des œuvres estampées et peintes à l’aérosol sur la foi, l’espoir et la protection à la galerie de l’hôtel de ville de Schwerte."],
    ["Foto anklicken, um es zu vergrößern.", "Select a photo to enlarge it.", "Seleccione una foto para ampliarla.", "Sélectionnez une photo pour l’agrandir."],
    ["Blick in die Rathausgalerie mit „Faith over Fear“ und „Pray“", "Gallery view with “Faith over Fear” and “Pray”", "Vista de la galería con «Faith over Fear» y «Pray»", "Vue de la galerie avec « Faith over Fear » et « Pray »"],
    ["Drei Werke in Goldrahmen", "Three works in gold frames", "Tres obras en marcos dorados", "Trois œuvres aux cadres dorés"],
    ["Michael Maria im Galeriegang", "Michael Maria in the gallery corridor", "Michael Maria en el pasillo de la galería", "Michael Maria dans le couloir de la galerie"],
    ["Mit Gästen in der Rathausgalerie", "With guests at the Town Hall Gallery", "Con invitados en la galería del Ayuntamiento", "Avec des invités à la galerie de l’hôtel de ville"],
    ["Michael Maria und Taro vor dem Rathaus", "Michael Maria and Taro outside the town hall", "Michael Maria y Taro frente al Ayuntamiento", "Michael Maria et Taro devant l’hôtel de ville"],
    ["Ausstellungsfotos von Chantal", "Exhibition photography by Chantal", "Fotografías de la exposición por Chantal", "Photographies de l’exposition par Chantal"],
    ["Das Plakat zur Ausstellung „Kunst mit Botschaft“. Zum Vergrößern anklicken.", "The poster for “Art with a Message.” Select to enlarge.", "Cartel de «Arte con un mensaje». Selecciónelo para ampliarlo.", "L’affiche de « L’art porteur d’un message ». Sélectionnez-la pour l’agrandir."],
    ["Zurück", "Previous", "Anterior", "Précédent"],
    ["Weiter", "Next", "Siguiente", "Suivant"],
    ["Originalgröße", "Original size", "Tamaño original", "Taille originale"],
    ["Ansicht einpassen", "Fit to view", "Ajustar a la pantalla", "Ajuster à l’écran"],
    ["Schließen", "Close", "Cerrar", "Fermer"],
    ["Werkansicht", "Artwork View", "Vista de la obra", "Vue de l’œuvre"],
    ["← Galerie", "← Gallery", "← Galería", "← Galerie"],
    ["Verkleinern", "Zoom out", "Alejar", "Réduire"],
    ["Vergrößern", "Zoom in", "Acercar", "Agrandir"],
    ["Mit der Lupe vergrößern", "Zoom in", "Acercar", "Agrandir"],
    ["Originalansicht", "Reset zoom", "Restablecer el zoom", "Réinitialiser le zoom"],
    ["Mit der Lupe hineinzoomen. Bei Vergrößerung das Bild scrollen oder mit dem Finger verschieben.", "Zoom in for a closer look. Scroll or swipe to move around the enlarged image.", "Amplíe la imagen para ver los detalles. Desplácese o deslice el dedo para recorrerla.", "Zoomez pour voir les détails. Faites défiler ou glissez le doigt pour parcourir l’image agrandie."],
    ["Dieses Werk konnte nicht gefunden werden.", "This artwork could not be found.", "No se encontró esta obra.", "Cette œuvre est introuvable."],
    ["Das Bild konnte nicht geladen werden.", "The image could not be loaded.", "No se pudo cargar la imagen.", "Impossible de charger l’image."],
    ["Bitte aktivieren Sie JavaScript, um die Werkansicht zu öffnen.", "Enable JavaScript to open the artwork view.", "Active JavaScript para abrir la vista de la obra.", "Activez JavaScript pour ouvrir la vue de l’œuvre."],
    ["Zurück zur Galerie", "Back to the Gallery", "Volver a la galería", "Retour à la galerie"],
    ["Zurück zur Website", "Back to the Website", "Volver al sitio web", "Retour au site"],
    ["Detailansicht mit Lupe öffnen", "Open artwork with zoom", "Abrir obra con zoom", "Ouvrir l’œuvre avec zoom"],
    ["Ausstellungsplakat vergrößern", "Enlarge the exhibition poster", "Ampliar el cartel de la exposición", "Agrandir l’affiche de l’exposition"],
    ["Ausstellungsplakat Kunst mit Botschaft vergrößern", "Enlarge the Art with a Message exhibition poster", "Ampliar el cartel de Arte con un mensaje", "Agrandir l’affiche de L’art porteur d’un message"],
    ["Michael Maria unter dem pinken Werk Angels Are Surrounding Me im Goldrahmen", "Michael Maria beneath the pink, gold-framed Angels Are Surrounding Me", "Michael Maria bajo la obra rosa Angels Are Surrounding Me, con marco dorado", "Michael Maria sous l’œuvre rose Angels Are Surrounding Me, au cadre doré"],
    ["Langer Rathausflur mit gerahmten Werken an beiden Wänden", "Long town hall corridor with framed works on both walls", "Largo pasillo del Ayuntamiento con obras enmarcadas a ambos lados", "Long couloir de l’hôtel de ville avec des œuvres encadrées de chaque côté"],
    ["Grüne, pinke und violette Schriftkunst in drei verzierten Goldrahmen", "Green, pink and purple lettering in three ornate gold frames", "Letras verdes, rosas y violetas en tres marcos dorados ornamentados", "Lettrages verts, roses et violets dans trois cadres dorés ouvragés"],
    ["Violettes Glitzerpapier mit Stempelschrift und Stiefelsignatur im Goldrahmen", "Purple glitter paper with stamped lettering and a boot signature in a gold frame", "Papel violeta con purpurina, letras estampadas y firma en forma de bota, con marco dorado", "Papier violet pailleté, lettrage au tampon et signature en forme de botte, dans un cadre doré"],
    ["Weiße Schrift mit dem Namen Michael Maria zwischen gesprühten Farbflächen", "Michael Maria in white lettering between areas of spray-painted color", "El nombre Michael Maria en letras blancas entre zonas de color pintadas con aerosol", "Le nom Michael Maria en lettres blanches entre des aplats peints à l’aérosol"],
    ["Michael Maria mit Sonnenbrille und Stiefeln im Galeriegang, in Schwarz-Weiß", "Black-and-white photo of Michael Maria in sunglasses and boots in the gallery corridor", "Foto en blanco y negro de Michael Maria con gafas de sol y botas en el pasillo de la galería", "Photo en noir et blanc de Michael Maria en lunettes de soleil et bottes dans le couloir de la galerie"],
    ["Michael Maria im dunklen Anzug mit Gästen in der Rathausgalerie", "Michael Maria in a dark suit with guests at the Town Hall Gallery", "Michael Maria con traje oscuro junto a invitados en la galería del Ayuntamiento", "Michael Maria en costume sombre avec des invités à la galerie de l’hôtel de ville"],
    ["Michael Maria und sein Hund Taro vor dem beleuchteten Rathaus bei Nacht", "Michael Maria and his dog Taro outside the illuminated town hall at night", "Michael Maria y su perro Taro frente al Ayuntamiento iluminado de noche", "Michael Maria et son chien Taro devant l’hôtel de ville illuminé de nuit"],
    ["Ausstellungsplakat MICHAEL MARIA – Kunst mit Botschaft, Rathaus Schwerte, 26. Oktober bis 26. November 2026", "MICHAEL MARIA exhibition poster for Art with a Message, Schwerte Town Hall, October 26 to November 26, 2026", "Cartel de MICHAEL MARIA para Arte con un mensaje, Ayuntamiento de Schwerte, del 26 de octubre al 26 de noviembre de 2026", "Affiche de MICHAEL MARIA pour L’art porteur d’un message, hôtel de ville de Schwerte, du 26 octobre au 26 novembre 2026"],
    ["Drei farbige Fassungen von Yes & Amen an der Wand der Rathausgalerie", "Three color versions of Yes & Amen on the Town Hall Gallery wall", "Tres versiones en color de Yes & Amen en la pared de la galería del Ayuntamiento", "Trois versions colorées de Yes & Amen au mur de la galerie de l’hôtel de ville"],
    ["Foto vergrößern", "Enlarge photo", "Ampliar foto", "Agrandir la photo"],
    ["© 2026 MICHAEL MARIA — DIVINE ART. All Rights Reserved.", "© 2026 MICHAEL MARIA — DIVINE ART. All Rights Reserved.", "© 2026 MICHAEL MARIA — DIVINE ART. Todos los derechos reservados.", "© 2026 MICHAEL MARIA — DIVINE ART. Tous droits réservés."],
    ["Ausstellungsfotos und Plakat vergrößert", "Enlarged exhibition photos and poster", "Fotos y cartel de la exposición ampliados", "Photos et affiche de l’exposition agrandies"]
  ].map(([source, ...localized]) => [source, localized]));

  function translate(source) {
    if (column < 0) return source;
    const direct = translations.get(source);
    if (direct) return direct[column];
    if (source.startsWith("Foto vergrößern: ")) {
      return translate("Foto vergrößern") + ": " + translate(source.slice("Foto vergrößern: ".length));
    }
    for (const separator of [" | ", " · ", " – "]) {
      if (source.includes(separator)) return source.split(separator).map(translate).join(separator);
    }
    const inches = /^ca\. ([\d,]+ × [\d,]+) Inch$/.exec(source);
    if (inches) {
      const value = language === "en" ? inches[1].replaceAll(",", ".") : inches[1];
      return [`Approx. ${value} in`, `Aprox. ${value} pulg.`, `Env. ${value} po`][column];
    }
    return language === "en" && /^\d[\d,]* × \d[\d,]* cm$/.test(source)
      ? source.replaceAll(",", ".") : source;
  }
  window.translateSite = translate;

  function languageUrl(url, code) {
    const localized = new URL(url);
    if (code === "de") localized.searchParams.delete("lang");
    else localized.searchParams.set("lang", code);
    return localized.href;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    if (column >= 0) {
      document.documentElement.lang = language;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: node => node.parentElement.closest("script, style, svg, noscript, body [lang]")
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      while (walker.nextNode()) {
        const node = walker.currentNode;
        node.nodeValue = node.nodeValue.replace(/\S(?:[\s\S]*\S)?/, translate);
      }
      for (const element of document.querySelectorAll("[alt], [aria-label]")) {
        for (const attribute of ["alt", "aria-label"]) {
          if (element.hasAttribute(attribute)) element.setAttribute(attribute, translate(element.getAttribute(attribute)));
        }
      }
      document.title = translate(document.title);
      for (const link of document.querySelectorAll("a[href]")) {
        const href = link.getAttribute("href");
        if (href.startsWith("#")) continue;
        const url = new URL(href, pageUrl);
        if (url.origin === pageUrl.origin && url.pathname.endsWith(".html")) {
          link.href = languageUrl(url, language);
        }
      }
    }

    const picker = document.createElement("nav");
    picker.className = "site-languages";
    picker.setAttribute("aria-label", { de: "Sprache", en: "Language", es: "Idioma", fr: "Langue" }[language]);
    for (const [code, name] of Object.entries(names)) {
      const link = document.createElement("a");
      link.textContent = name;
      link.lang = link.hreflang = code;
      link.href = languageUrl(location.href, code);
      if (code === language) link.setAttribute("aria-current", "true");
      picker.append(link);
    }
    if (header) header.after(picker);
    else document.body.prepend(picker);
    // Keep exhibition anchors and gallery section anchors when switching languages.
    addEventListener("hashchange", () => {
      for (const link of picker.querySelectorAll("a")) {
        link.href = languageUrl(location.href, link.hreflang);
      }
    });
  });
})();
