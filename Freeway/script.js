const productData = {
    original: {
        title: "Freeway Cola\nOriginal 0,33 l",
        desc: "Klassisches, koffeinhaltiges Erfrischungsgetränk mit Zucker. Perfekt gekühlt in der handlichen 0,33 l Dose.",
        tags: ["Mit Koffein", "Original Taste", "0,33 l Dose"],
        meta: "330 ml / 139 kcal",
        footerNote: "Lidl Eigenmarke Freeway • zzgl. 0,25 € Einwegpfand • Hergestellt in Deutschland",
        price: 0.39,
        bogenTitle: "Warenbeschreibungsbogen – Freeway Cola Original",
        sensesBadge: "Original",
        rows: [
            { label: "Artikel (Name, genaue Bezeichnung)", value: "Freeway Cola – koffeinhaltiges Erfrischungsgetränk (0,33 l Dose)" },
            { label: "Hersteller", value: "Lidl Stiftung & Co. KG (Eigenmarke Freeway), abgefüllt durch MEG (Mitteldeutsche Erfrischungsgetränke GmbH & Co. KG)" },
            { label: "Ursprungsland", value: "Deutschland (DE)" },
            { label: "Form", value: "Flüssig, in zylindrischer 0,33 l Aluminium- bzw. Weißblech-Getränkedose mit Ring-Pull-Verschluss" },
            { label: "Farbe", value: "Getränk: dunkelbraun bis schwarz; Dose: überwiegend rot mit weißem Schriftzug" },
            { label: "Ausführung", value: "0,33 l Einweg-Getränkedose (auch im 6er-Pack oder als größere Flasche erhältlich)" },
            { label: "Beschaffenheit", value: "Flüssig, kohlensäurehaltig, spritzig, klar" },
            { label: "Material / Zusammensetzung / Zutaten", value: "Wasser, Zucker, Kohlensäure, Farbstoff E 150d (Ammonsulfit-Zuckerkulör), Säuerungsmittel Phosphorsäure, natürliches Aroma, Aroma Koffein" },
            { label: "Herstellungsangaben", value: "Hergestellt in Deutschland, ohne Konservierungsstoffe (durch Kohlensäure und Säure haltbar)" },
            { label: "Technische Daten", value: "0,33 l (330 ml) Inhalt; ca. 42 kcal pro 100 ml (ca. 139 kcal pro Dose); 10,6 g Zucker pro 100 ml (ca. 35 g pro Dose); ca. 9–10 mg Koffein pro 100 ml" },
            { label: "Verwendungsmöglichkeiten / Einsatzgebiete", value: "Perfekt gekühlt für unterwegs, Schule, Arbeit, Pause, Sportveranstaltungen oder als handliche Einzelportion" },
            { label: "Bedienungsinformationen / Gebrauchsanweisung", value: "Aufreißlasche (Ring-Pull) hochziehen und vorsichtig eindrücken. Vor dem Öffnen nicht schütteln." },
            { label: "Montage", value: "Keine Montage erforderlich" },
            { label: "Produkterhaltung / Pflege / Wartung", value: "Geöffnete Dose nicht wiederverschließbar – daher zeitnah verzehren, damit Kohlensäure und Frische erhalten bleiben." },
            { label: "Aufbewahrung / Haltbarkeit (MHD)", value: "Kühl, trocken und lichtgeschützt lagern (vor Frost schützen). MHD auf dem Dosenboden (ungeöffnet ca. 9–12 Monate)." },
            { label: "Nachhaltigkeit / Gesundheit / Umweltschutz", value: "Hoher Zuckergehalt (in Maßen genießen); enthält Koffein. Dose mit 0,25 € Einwegpfand für den Recyclingkreislauf." },
            { label: "Garantie", value: "Gesetzliche Gewährleistung / Zufriedenheitsgarantie bei Lidl bei fehlerhafter Ware" },
            { label: "Kundendienst", value: "Telefonisch, per E-Mail, Kontaktformular oder direkt in jeder Lidl-Filiale" },
            { label: "Kontaktdaten", value: "Lidl Dienstleistung GmbH & Co. KG, Bonfelder Str. 2, 74206 Bad Wimpfen | Tel.: 0800 4353361 | www.lidl.de" },
            { label: "Preis", value: "ca. 0,39 € – 0,49 € pro 0,33 l Dose (zzgl. 0,25 € Einwegpfand)" }
        ],
        senses: [
            { sense: "Sehen", text: "Handliche rote 0,33 l Dose mit glänzender Metalloberfläche; beim Einschenken dunkelbraune, sprudelnde Flüssigkeit." },
            { sense: "Hören", text: "Typisches, lautes „Klick-Zisch“ beim Öffnen der Ring-Pull-Lasche und feines Prickeln." },
            { sense: "Riechen", text: "Klassisch süßlich-würziger Cola-Duft mit feiner Karamellnote." },
            { sense: "Fühlen", text: "Eiskaltes, glattes Dosenmetall in der Hand; im Mund intensiv spritzig." },
            { sense: "Schmecken", text: "Vollmundig süß mit Zucker und typischem Cola-Aroma." }
        ]
    },
    zero: {
        title: "Freeway Cola\nZero 0,33 l",
        desc: "Kalorienfreies, koffeinhaltiges Erfrischungsgetränk mit Süßungsmitteln – voller Cola-Geschmack ohne Zucker in der 0,33 l Dose.",
        tags: ["0 g Zucker", "Mit Koffein", "0,33 l Dose"],
        meta: "330 ml / ~1 kcal",
        footerNote: "Lidl Eigenmarke Freeway • zzgl. 0,25 € Einwegpfand • Enthält eine Phenylalaninquelle",
        price: 0.39,
        bogenTitle: "Warenbeschreibungsbogen – Freeway Cola Zero",
        sensesBadge: "Zero",
        rows: [
            { label: "Artikel (Name, genaue Bezeichnung)", value: "Freeway Cola Zero – kalorienfreies, koffeinhaltiges Erfrischungsgetränk mit Süßungsmitteln (0,33 l Dose)" },
            { label: "Hersteller", value: "Lidl Stiftung & Co. KG (Eigenmarke Freeway), abgefüllt durch MEG (Mitteldeutsche Erfrischungsgetränke GmbH & Co. KG)" },
            { label: "Ursprungsland", value: "Deutschland (DE)" },
            { label: "Form", value: "Flüssig, in zylindrischer 0,33 l Aluminium- bzw. Weißblech-Getränkedose mit Ring-Pull-Verschluss" },
            { label: "Farbe", value: "Getränk: dunkelbraun bis schwarz; Dose: überwiegend schwarz mit roten und weißen Akzenten" },
            { label: "Ausführung", value: "0,33 l Einweg-Getränkedose (auch im 6er-Pack oder als größere Flasche erhältlich)" },
            { label: "Beschaffenheit", value: "Flüssig, kohlensäurehaltig, spritzig, klar" },
            { label: "Material / Zusammensetzung / Zutaten", value: "Wasser, Kohlensäure, Farbstoff E 150d, Säuerungsmittel Phosphorsäure, Süßungsmittel (Cyclamat, Acesulfam K, Aspartam), natürliches Aroma, Aroma Koffein, Säureregulator Natriumcitrat. Enthält eine Phenylalaninquelle." },
            { label: "Herstellungsangaben", value: "Hergestellt in Deutschland, zuckerfrei und ohne Zusatz von Konservierungsstoffen" },
            { label: "Technische Daten", value: "0,33 l (330 ml) Inhalt; ca. 0–1 kcal pro 100 ml; 0,0 g Zucker pro Dose; ca. 9–10 mg Koffein pro 100 ml" },
            { label: "Verwendungsmöglichkeiten / Einsatzgebiete", value: "Kalorienfreie Erfrischung für unterwegs, Arbeit oder Schule – ideal für eine zuckerbewusste Ernährung" },
            { label: "Bedienungsinformationen / Gebrauchsanweisung", value: "Aufreißlasche (Ring-Pull) hochziehen und vorsichtig eindrücken. Vor dem Öffnen nicht schütteln." },
            { label: "Montage", value: "Keine Montage erforderlich" },
            { label: "Produkterhaltung / Pflege / Wartung", value: "Geöffnete Dose zeitnah verzehren, da sie nicht wiederverschließbar ist." },
            { label: "Aufbewahrung / Haltbarkeit (MHD)", value: "Kühl, trocken und lichtgeschützt lagern (nicht einfrieren). MHD auf dem Dosenboden (ungeöffnet ca. 9–12 Monate)." },
            { label: "Nachhaltigkeit / Gesundheit / Umweltschutz", value: "Zucker- und kalorienfrei, enthält Süßungsmittel (Phenylalaninquelle) und Koffein. Dose mit 0,25 € Einwegpfand für den Recyclingkreislauf." },
            { label: "Garantie", value: "Gesetzliche Gewährleistung / Zufriedenheitsgarantie bei Lidl bei fehlerhafter Ware" },
            { label: "Kundendienst", value: "Telefonisch, per E-Mail, Kontaktformular oder direkt in jeder Lidl-Filiale" },
            { label: "Kontaktdaten", value: "Lidl Dienstleistung GmbH & Co. KG, Bonfelder Str. 2, 74206 Bad Wimpfen | Tel.: 0800 4353361 | www.lidl.de" },
            { label: "Preis", value: "ca. 0,39 € – 0,49 € pro 0,33 l Dose (zzgl. 0,25 € Einwegpfand)" }
        ],
        senses: [
            { sense: "Sehen", text: "Edle schwarze 0,33 l Dose mit rotem Akzent; im Glas optisch nicht von der Original-Cola zu unterscheiden." },
            { sense: "Hören", text: "Kräftiges „Klick-Zisch“ beim Aufreißen der Lasche und spritziges Sprudeln." },
            { sense: "Riechen", text: "Frischer, leicht würziger Cola-Geruch ohne schweren Zuckergeruch." },
            { sense: "Fühlen", text: "Kühle, leicht zu greifende Metalldose; erfrischend prickelnd auf der Zunge." },
            { sense: "Schmecken", text: "Deutlich süß durch Süßungsmittel, leichterer Abgang ohne Zuckerfilm." }
        ]
    }
};

const evnItems = [
    {
        eigenschaft: "Kompakte 0,33 l Getränkedose",
        vorteil: "Kühlt sehr schnell durch und passt in jede Tasche.",
        nutzen: "Sie haben unterwegs sofort eine eiskalte, perfekt portionierte Erfrischung."
    },
    {
        eigenschaft: "Günstiger Eigenmarken-Preis (zzgl. 0,25 € Pfand)",
        vorteil: "Deutlich preiswerter als bekannte Marken-Coladosen.",
        nutzen: "Sie sparen bei jeder Dose Geld, ohne auf Cola-Geschmack zu verzichten."
    },
    {
        eigenschaft: "Wahlweise Original oder Zero (0 g Zucker)",
        vorteil: "Beide Varianten in derselben praktischen Dosengröße.",
        nutzen: "Jeder kann genau die Sorte wählen, die zur eigenen Ernährung passt."
    },
    {
        eigenschaft: "Enthält Koffein & feine Kohlensäure",
        vorteil: "Sorgt für spritzige Frische ohne schwere Glasflasche.",
        nutzen: "Ideal für kurze Pausen, Lernphasen oder lange Fahrten mit extra Wachmacher."
    },
    {
        eigenschaft: "Einwegpfand-Dose (0,25 €) aus Metall",
        vorteil: "Leicht zu transportieren und im Pfandkreislauf recycelbar.",
        nutzen: "Unkomplizierte Entsorgung und Rückgabe direkt im Lidl-Leergutautomaten."
    }
];

let currentVariant = "original";
let currentQty = 1;
let pillIndicator = null;

function formatEuro(value) {
    return value.toFixed(2).replace(".", ",") + " €";
}

function updatePrice() {
    const base = productData[currentVariant].price;
    document.getElementById("price-display").textContent = formatEuro(base * currentQty);
}

function renderFeatureTags() {
    document.getElementById("feature-tags-original").innerHTML = productData.original.tags
        .map(tag => `<span class="feature-tag">${tag}</span>`)
        .join("");
    document.getElementById("feature-tags-zero").innerHTML = productData.zero.tags
        .map(tag => `<span class="feature-tag">${tag}</span>`)
        .join("");
}

function initPillIndicator() {
    const nav = document.querySelector(".top-pills");
    if (!nav) return;

    pillIndicator = document.createElement("span");
    pillIndicator.className = "pill-indicator";
    pillIndicator.setAttribute("aria-hidden", "true");
    nav.prepend(pillIndicator);

    updatePillIndicator(false);
}

function updatePillIndicator(animate = true) {
    const nav = document.querySelector(".top-pills");
    const activePill = document.querySelector(".top-pill.active");
    if (!nav || !activePill || !pillIndicator) return;

    if (!animate) {
        pillIndicator.style.transition = "none";
    }

    pillIndicator.style.width = `${activePill.offsetWidth}px`;
    pillIndicator.style.transform = `translateX(${activePill.offsetLeft}px)`;

    activePill.scrollIntoView({
        behavior: animate ? "smooth" : "auto",
        block: "nearest",
        inline: "nearest"
    });

    if (!animate) {
        void pillIndicator.offsetWidth;
        pillIndicator.style.transition = "";
    }
}

function applyVariant(variant) {
    const isInitial = document.getElementById("table-bogen").innerHTML === "";
    if (variant === currentVariant && !isInitial) {
        return;
    }

    const prevVariant = currentVariant;
    currentVariant = variant;
    const data = productData[variant];

    document.body.classList.toggle("theme-zero", variant === "zero");
    document.querySelectorAll(".tone-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.variant === variant);
    });

    const canOriginal = document.getElementById("can-original");
    const canZero = document.getElementById("can-zero");
    const outgoingCan = prevVariant === "original" ? canOriginal : canZero;
    const incomingCan = variant === "original" ? canOriginal : canZero;

    if (!isInitial) {
        outgoingCan.classList.remove("active");
        outgoingCan.classList.add("exit-down");

        incomingCan.classList.remove("exit-down");
        incomingCan.style.transition = "none";
        incomingCan.style.transform = "translateY(-100vh) rotate(-14deg) scale(0.95)";
        incomingCan.style.opacity = "0";
        void incomingCan.offsetWidth;
        incomingCan.style.transition = "";
        incomingCan.style.transform = "";
        incomingCan.style.opacity = "";
        incomingCan.classList.add("active");
    }

    document.getElementById("info-original").classList.toggle("active", variant === "original");
    document.getElementById("info-zero").classList.toggle("active", variant === "zero");

    document.getElementById("footer-note").textContent = data.footerNote;
    document.getElementById("bogen-title").textContent = data.bogenTitle;
    document.getElementById("senses-badge").textContent = data.sensesBadge;

    document.getElementById("table-bogen").innerHTML = data.rows.map(row => `
        <tr>
            <td class="field-name">${row.label}</td>
            <td class="field-value">${row.value}</td>
        </tr>
    `).join("");

    document.getElementById("sense-list").innerHTML = data.senses.map(item => `
        <li>
            <strong>${item.sense}</strong>
            <span>${item.text}</span>
        </li>
    `).join("");

    updatePrice();
}

function renderCompareTable() {
    document.getElementById("table-compare").innerHTML = productData.original.rows.map((row, index) => `
        <tr>
            <td class="field-name">${row.label}</td>
            <td class="field-value">${row.value}</td>
            <td class="field-value">${productData.zero.rows[index].value}</td>
        </tr>
    `).join("");
}

function renderEVN() {
    document.getElementById("evn-list").innerHTML = evnItems.map(item => `
        <div class="evn-item">
            <div><strong>Eigenschaft:</strong> ${item.eigenschaft}</div>
            <div><strong>Vorteil:</strong> ${item.vorteil}</div>
            <div><strong>Nutzen:</strong> ${item.nutzen}</div>
        </div>
    `).join("");
}

function switchView(viewName) {
    document.querySelectorAll(".top-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach(sec => {
        sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    updatePillIndicator(true);
}

function toggleVariant() {
    applyVariant(currentVariant === "original" ? "zero" : "original");
}

document.querySelectorAll(".tone-btn").forEach(btn => {
    btn.addEventListener("click", () => applyVariant(btn.dataset.variant));
});

document.querySelectorAll(".top-pill").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("qty-minus").addEventListener("click", () => {
    if (currentQty > 1) {
        currentQty--;
        document.getElementById("qty-value").textContent = currentQty;
        updatePrice();
    }
});

document.getElementById("qty-plus").addEventListener("click", () => {
    currentQty++;
    document.getElementById("qty-value").textContent = currentQty;
    updatePrice();
});

document.getElementById("arrow-prev").addEventListener("click", toggleVariant);
document.getElementById("arrow-next").addEventListener("click", toggleVariant);
document.getElementById("btn-quick-switch").addEventListener("click", toggleVariant);
document.getElementById("btn-open-bogen").addEventListener("click", () => switchView("bogen"));
document.getElementById("btn-info").addEventListener("click", () => switchView("verkauf"));

window.addEventListener("resize", () => updatePillIndicator(false));

renderFeatureTags();
renderCompareTable();
renderEVN();
applyVariant("original");
initPillIndicator();