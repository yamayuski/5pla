import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公民館の防災倉庫」の演出データ。
 * interact 連鎖、zone 発火、人影 hinansha / hinansha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bousai-souko-01ha",
  title: "公民館の防災倉庫",
  intro: [
    "公民館の防災倉庫。",
    "遠くで、防災無線のノイズ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "公民館の防災倉庫。備蓄品を、点検する。", duration: 5 },
        { type: "objective", text: "非常食を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hijoushoku", label: "非常食を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hijoushoku" }, volume: 0.6 },
        { type: "subtitle", text: "非常食の賞味期限が、全て、今日の日付。昨日までは、別の年のものだった。", duration: 5 },
        { type: "objective", text: "毛布の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の山が、わずかに、温かい。ついさっきまで、誰かが、いた。", duration: 5 },
        { type: "objective", text: "避難者名簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meibo6", label: "避難者名簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo6" }, volume: 0.6 },
        { type: "subtitle", text: "避難者名簿に、新しい行。筆跡は、あなたのもの。人数の欄が、一人ずつ、増える。", duration: 5 },
        { type: "objective", text: "発電機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hatsudenki", label: "発電機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hatsudenki" }, volume: 0.6 },
        { type: "subtitle", text: "発電機が、勝手に、唸り始める。燃料計は、空のまま。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "外の防災無線が、鳴り出す。聞き取れない声で、避難を、呼びかけている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "毛布の山の陰に、人が、座っている。膝を抱え、顔を伏せたまま、小さく、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinansha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布の山が、一斉に、動き出す。全て、人。起き上がった顔が、誰も、目を持たない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinansha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinansha2", visible: false },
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
        { type: "lights", group: "bs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "防災無線の声が、倉庫の外壁の、すぐ向こうで、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinansha2", visible: true },
        { type: "move", target: "hinansha2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinansha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公民館の防災倉庫",
          text: "「全員、避難完了」\n翌朝、防災倉庫の名簿は、町の全員の名前で、埋まっていた。最後の行だけ、まだ、インクが乾いていなかった。",
        },
      ],
    })),
  ],
};
