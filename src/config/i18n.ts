export type Locale = "en" | "pcm" | "ha" | "yo" | "ig";

export const LOCALE_OPTIONS: { id: Locale; label: string; short: string }[] = [
  { id: "en",  label: "English",         short: "EN" },
  { id: "pcm", label: "Nigerian Pidgin", short: "PID" },
  { id: "ha",  label: "Hausa",           short: "HA" },
  { id: "yo",  label: "Yorùbá",          short: "YO" },
  { id: "ig",  label: "Igbo",            short: "IG" },
];

export const TRANSLATIONS: Record<
  Locale,
  {
    heroTagline: string;
    sellFree: string;
    whatsappHelp: string;
    payOnInstall: string;
    tryDemo: string;
    hubNote: string;
  }
> = {
  en: {
    heroTagline: "Intelligent farming tools, rented IoT kits, and direct buyers across 36 states + FCT.",
    sellFree: "List your farm produce for free — pay zero upfront fees.",
    whatsappHelp: "Chat with ISA Field Desk on WhatsApp",
    payOnInstall: "Pay on Installation (Hardware)",
    tryDemo: "Try Instant Demo Preview (No Sign-Up Needed)",
    hubNote: "CAC Reg: RC-1948201 · Field Hubs: Lagos, Abuja FCT, Kano, Ibadan, Enugu",
  },
  pcm: {
    heroTagline: "Beta farm tools, IoT sensor kits wey we dey rent & maintain, plus sure buyers for all 36 states.",
    sellFree: "Put your farm market for free — no upfront charge at all.",
    whatsappHelp: "Chat ISA Field Desk for WhatsApp",
    payOnInstall: "Pay When We Install Am (Hardware)",
    tryDemo: "Test Demo First (No Need to Sign Up)",
    hubNote: "CAC Reg: RC-1948201 · Our Offices: Lagos, Abuja FCT, Kano, Ibadan, Enugu",
  },
  ha: {
    heroTagline: "Kayan aikin noma na zamani, na'urorin IoT na haya da gyara, da masu saye a jihohi 36 + FCT.",
    sellFree: "Sanya amfanin gonarka kyauta — babu kudin farko.",
    whatsappHelp: "Yi magana da ISA Field Desk a WhatsApp",
    payOnInstall: "Biya Bayan An Sanya Na'ura",
    tryDemo: "Gwada Samfurin Demo Kyauta",
    hubNote: "CAC Reg: RC-1948201 · Ofisoshi: Lagos, Abuja FCT, Kano, Ibadan, Enugu",
  },
  yo: {
    heroTagline: "Ohun èlò àgbẹ̀ ọlọ́gbọ́n, ẹ̀rọ IoT fún yíyá pẹ̀lú ìtọ́jú, àti àwọn olùrà ní ìpínlẹ̀ 36 + FCT.",
    sellFree: "Fi ọjà oko rẹ sílẹ̀ lọ́fẹ̀ẹ́ — kò sí owó ìbẹ̀rẹ̀.",
    whatsappHelp: "Bá ISA Field Desk sọ̀rọ̀ lórí WhatsApp",
    payOnInstall: "Sanwó Lẹ́yìn Ìfìsílẹ̀ (Hardware)",
    tryDemo: "Dán Àpẹẹrẹ Wò Lọ́fẹ̀ẹ́",
    hubNote: "CAC Reg: RC-1948201 · Ọ́fíìsì Wa: Lagos, Abuja FCT, Kano, Ibadan, Enugu",
  },
  ig: {
    heroTagline: "Ngwá ọrụ ugbo ọgbara ọhụrụ, ngwa IoT mgbazinye na ndozi, na ndị na-azụ ahịa na steeti 36 + FCT.",
    sellFree: "Tinye ihe ubi gị n'efu — enweghị ụgwọ mbụ.",
    whatsappHelp: "Kpọtụrụ ISA Field Desk na WhatsApp",
    payOnInstall: "Kwụọ Ụgwọ Mgbe Etinyere Ngwa",
    tryDemo: "Nwalee Demo Ugbu a (Achọghị Ndebanye Aha)",
    hubNote: "CAC Reg: RC-1948201 · Ọfịs Anyị: Lagos, Abuja FCT, Kano, Ibadan, Enugu",
  },
};
