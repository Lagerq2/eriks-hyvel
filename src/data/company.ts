import { photo } from "./photos";
export const company = {
  name: "Eriks Hyvelentreprenad",
  phone: "070-658 20 93",
  tel: "+46706582093",
  email: "" as string,
  area: "" as string,
  facebook:
    "https://www.facebook.com/p/Eriks-Hyvelentreprenad-100057058316597/",
};
export const menu = [
  ["start", "Start"],
  ["tjanster", "Tjänster"],
  ["om", "Om företaget"],
  ["maskinpark", "Maskinpark"],
  ["kontakt", "Kontakt"],
];
export const machine = photo(
  "mattsson-261s",
  "Gul Mattsson 261 S med mittmonterat hyvelblad och frontblad",
);
export const hero = machine;
export const copy = {
  heading: "Väghyvling med precision",
  intro:
    "Eriks Hyvelentreprenad utför väghyvling, hyveljustering, grusåtervinning och kantskärning.",
  aboutHeading: "Det börjar med vägen.",
  about:
    "Var samlas vattnet när det regnar? Var bildas spåren igen? Du som kör på vägen varje dag vet var problemen finns. Hos Eriks Hyvelentreprenad pratar du direkt med Erik om hur vägen ser ut och vad du vill få gjort.",
  machineHeading: "Mattsson 261 S",
  machineText:
    "Från förarplatsen går det att följa hur gruset rör sig längs hyvelbladet mellan hjulparen. Med bladets vinkel och höjd styr föraren både hur mycket material som flyttas och vilken lutning vägen får.",
  contactHeading: "Prata med Erik",
  contact:
    "Vill du ha en offert? Berätta var vägen ligger, ungefär hur lång sträckan är och vad du behöver hjälp med.",
};
export const services = [
  {
    title: "Väghyvling",
    text: "Har grusvägen fått hjulspår eller tvättbräda? Vi jämnar ut körbanan och formar vägbanan så att regnvattnet kan rinna av.",
    image: photo("vaghyvling", "Väghyvling på grusväg"),
  },
  {
    title: "Hyveljustering",
    text: "När höjden och lutningen är viktiga finjusterar vi underlaget med väghyveln. Utgångspunkten är de nivåer som ska gälla för just din yta.",
    image: photo("hyveljustering", "Justering av underlag med väghyvel"),
  },
  {
    title: "Grusåtervinning och kantskärning",
    text: "Vi skär ner höga vägkanter som håller kvar vatten på vägen. Grus som hamnat längs kanten kan då tas till vara och föras tillbaka till vägbanan.",
    image: photo("kantskarning", "Kantskärning längs en grusväg"),
  },
];
export const gallery = [machine, ...services.map((s) => s.image)].filter(
  (image) => image.src,
);
if (gallery.length > 1) menu.splice(-1, 0, ["galleri", "Galleri"]);
