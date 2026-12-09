import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「入店音」の演出データ。
 * 店内灯 group store、入店人数 c0〜c3（切り替え）、レジの看板 register（interact）、人影 cust1〜cust4。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nyuten-k5zb",
  title: "入店音",
  intro: [
    "深夜のコンビニ。夜勤は、あなた一人。",
    "入口の自動ドアが開くたびに、入店音が鳴る。",
  ],
  spawn: { position: [3, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.006 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "深夜二時のコンビニ。レジにいるのは、あなただけ。", duration: 5 },
        { type: "objective", text: "レジで店番をする" },
      ],
    },
    {
      id: "door1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "visible", target: "c0", visible: false },
        { type: "visible", target: "c1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "ピンポーン。自動ドアが、開いた。……誰も、入ってこない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "cust1",
      when: { type: "time", at: 55 },
      actions: [
        { type: "visible", target: "cust1", visible: true },
        { type: "subtitle", text: "棚の奥の通路に、お客さんが立っている。いつ、入ってきた？", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "cust1-gone",
      when: { type: "lookAway", target: "cust1", minAngleDeg: 65 },
      requires: ["cust1"],
      actions: [
        { type: "visible", target: "cust1", visible: false },
        { type: "visible", target: "cust2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "door2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "c1", visible: false },
        { type: "visible", target: "c2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "sound", sound: "chime", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ピンポーン、ピンポーン、ピンポーン。三回。誰も、いない。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
        { type: "visible", target: "cust3", visible: true },
      ],
    },
    {
      id: "reg",
      when: { type: "interact", target: "register", label: "レジを打つ", maxDistance: 3 },
      requires: ["door2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "バーコードを通していないのに、レジの画面に、商品が三点、積み上がっている。……『あなた』という商品名。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "door3",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "c2", visible: false },
        { type: "visible", target: "c3", visible: true },
        { type: "lights", group: "store", on: false },
        { type: "sound", sound: "chime", at: "player", volume: 0.9 },
        { type: "sound", sound: "chime", at: "behind", volume: 0.9 },
        { type: "subtitle", text: "ピンポーン。ピンポーン。ピンポーン。止まらない。七回。照明が、全部、落ちた。", duration: 5 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "visible", target: "cust4", visible: true },
        { type: "objective", text: "冷蔵ケースの方を確かめる" },
      ],
    },
    {
      id: "cooler",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "store", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cust1", visible: false },
        { type: "visible", target: "cust2", visible: false },
        { type: "visible", target: "cust3", visible: false },
        { type: "face", target: "cust4" },
        { type: "sound", sound: "whisper", at: { node: "cust4" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "明かりが戻った。冷蔵ケースの前に、お客さんが、一人。……こちらを向いて、レジに並んでいる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cust4", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["cooler"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cust4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cust4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "入店音",
          text: "翌朝の売上報告には、深夜の来客数が、七名と記録されていた。\n防犯カメラには、自動ドアが開く映像だけが、七回、映っていた。",
        },
      ],
    })),
  ],
};
