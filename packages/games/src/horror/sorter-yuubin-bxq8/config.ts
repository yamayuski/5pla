import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便局の仕分け室」の演出データ。
 * interact 連鎖、zone 発火、人影 haitatsu / haitatsu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sorter-yuubin-bxq8",
  title: "郵便局の仕分け室",
  intro: [
    "年末の郵便局。",
    "遠くで、仕分け機の音。",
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
        { type: "subtitle", text: "年末の郵便局。宛名不明の郵便を、仕分ける。", duration: 5 },
        { type: "objective", text: "仕分け棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiwake", label: "仕分け棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiwake" }, volume: 0.6 },
        { type: "subtitle", text: "宛名不明の手紙の宛先が、全て、この部屋。消印は、明日の日付。", duration: 5 },
        { type: "objective", text: "郵便袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fukuro", label: "郵便袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro" }, volume: 0.6 },
        { type: "subtitle", text: "郵便袋の中の手紙が、全て、あなたの筆跡。日付は、あなたが、まだ書いていない日。", duration: 5 },
        { type: "objective", text: "宛名不明箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fumei", label: "宛名不明箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fumei" }, volume: 0.6 },
        { type: "subtitle", text: "宛名不明箱の底に、一通だけ、赤い封筒。表書きは、「あなたへ」。", duration: 5 },
        { type: "objective", text: "消印機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "inkan", label: "消印機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "inkan" }, volume: 0.6 },
        { type: "subtitle", text: "消印機が、独りでに、一度、押される。押された跡は、人の指紋。", duration: 5 },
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
        { type: "subtitle", text: "仕分け機が、勝手に動き出す。手紙が、全て、同じ方向へ、流れていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haitatsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の陰に、配達員の制服。帽子の下に顔はなく、一通の手紙だけが、ゆっくり、こちらへ差し出されている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haitatsu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haitatsu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haitatsu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての郵便袋が、一斉に破れる。手紙の洪水の中から、顔のない配達員が、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haitatsu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haitatsu2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚の向こうから、封を切る音が、一通ずつ、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haitatsu2", visible: true },
        { type: "move", target: "haitatsu2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haitatsu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便局の仕分け室",
          text: "「速達です」\n翌朝、仕分け室の宛名不明箱に、新しい手紙が一通入っていた。差出人欄に、あなたの住所と、名前だけがあった。",
        },
      ],
    })),
  ],
};
