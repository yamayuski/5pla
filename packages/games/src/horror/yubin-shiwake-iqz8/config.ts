import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便局の仕分け室」の演出データ。
 * 不明郵便箱 fumei → shiwake → keshiin → chizu の interact 連鎖、zone 発火の手紙、人影 haitatsu / tegamiotoko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yubin-shiwake-iqz8",
  title: "郵便局の仕分け室",
  intro: [
    "年末の郵便局。",
    "遠くで、集配車の、エンジン音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "年末の郵便局。夜勤の仕分けを、手伝う。", duration: 5 },
        { type: "objective", text: "不明郵便箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fumei", label: "不明郵便箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fumei" }, volume: 0.6 },
        { type: "subtitle", text: "宛先不明の束。上の一通が、あなたの住所に、書き換わる。差出人は、あなた。", duration: 5 },
        { type: "objective", text: "仕分け棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shiwake", label: "仕分け棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiwake" }, volume: 0.6 },
        { type: "subtitle", text: "棚の全ての区分が、あなたの住所。ポストの口から、手紙が、溢れてくる。", duration: 5 },
        { type: "objective", text: "消印機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keshiin", label: "消印機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "keshiin" }, volume: 0.6 },
        { type: "subtitle", text: "消印機が、勝手に、押される。日付は、一年後。印影は、あなたの名前。", duration: 5 },
        { type: "objective", text: "配達地図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chizu", label: "配達地図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chizu" }, volume: 0.6 },
        { type: "subtitle", text: "配達地図に、赤い線。全ての配達ルートが、この仕分け室で、終わっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "手紙が、棚から、雪のように、溢れ落ちる。照明が、揺れ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haitatsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の間に、配達員。手紙を一通、握りしめ、宛先を、読み上げ続けている。声は、あなたの住所。", duration: 4 },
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
        { type: "visible", target: "tegamiotoko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "配達地図の裏の闇から、手紙で全身を覆われた人影。封筒が、ざわざわと、擦れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tegamiotoko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tegamiotoko", visible: false },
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
        { type: "lights", group: "ys", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "手紙の擦れる音が、四方から、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ys", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tegamiotoko", visible: true },
        { type: "move", target: "tegamiotoko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tegamiotoko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tegamiotoko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tegamiotoko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便局の仕分け室",
          text: "「本日、配達完了」\n翌朝、あなたの自宅の郵便受けに、差出人のない手紙が、一通。中には、あなたの、髪の毛が、入っていた。",
        },
      ],
    })),
  ],
};
