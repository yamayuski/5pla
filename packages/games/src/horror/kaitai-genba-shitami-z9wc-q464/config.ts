import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「解体現場の仮囲い」の演出データ。
 * interact 連鎖、zone 発火、人影 kaitai-hito / kaitai-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaitai-genba-shitami-z9wc-q464",
  title: "解体現場の仮囲い",
  intro: [
    "夜の解体現場。",
    "遠くの砂嵐の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の解体現場。警備の見回り。", duration: 5 },
        { type: "objective", text: "壁の残骸を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kabe", label: "壁の残骸を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kabe" }, volume: 0.6 },
        { type: "subtitle", text: "壁の残骸が、昨日、崩した位置に、元通り。壁紙の柄まで、同じ。", duration: 5 },
        { type: "objective", text: "養生シートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sheet", label: "養生シートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sheet" }, volume: 0.6 },
        { type: "subtitle", text: "養生シートの裏に、窓の灯り。誰かが、シートの向こうで、洗濯物を、干している。", duration: 5 },
        { type: "objective", text: "重機のキーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "key", label: "重機のキーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "key" }, volume: 0.6 },
        { type: "subtitle", text: "重機のキーを手に取る。キーホルダーに、あなたの、実家の鍵。", duration: 5 },
        { type: "objective", text: "表札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hyousatsu", label: "表札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hyousatsu" }, volume: 0.6 },
        { type: "subtitle", text: "表札の文字が、あなたの苗字に、変わる。ポストに、郵便物が、溜まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかの部屋で、テレビの、砂嵐の音。電気は、とうに、止まっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaitai-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "崩れかけた部屋の奥、住人のような人影。壊れた壁の前で、静かに、ちゃぶ台を、拭いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaitai-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaitai-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaitai-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "重機が、勝手に、唸る。壁の残骸の間から、無数の、住人の、顔が、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaitai-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaitai-hito2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "仮囲いの出入口が、板で、塞がる。部屋の壁が、周囲から、一枚ずつ、立ち上がって、通路を、狭める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaitai-hito2", visible: true },
        { type: "move", target: "kaitai-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaitai-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaitai-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaitai-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "解体現場の仮囲い",
          text: "「おかえり、おかえり」\n翌朝、解体現場の警備日誌の最終行は、「異常なし」。部屋の、壁の中から、あなたの腕時計の音が、聞こえた。",
        },
      ],
    })),
  ],
};
