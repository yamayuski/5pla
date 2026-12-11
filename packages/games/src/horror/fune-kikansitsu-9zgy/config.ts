import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物船の機関室」の演出データ。
 * interact 連鎖、zone 発火、人影 kikanshi / kikanshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fune-kikansitsu-9zgy",
  title: "貨物船の機関室",
  intro: [
    "外洋の貨物船の機関室。",
    "遠くで、機関の低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "外洋の貨物船。機関室を、夜直で、巡回する。", duration: 5 },
        { type: "objective", text: "主機関を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shikikan", label: "主機関を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shikikan" }, volume: 0.6 },
        { type: "subtitle", text: "当直表の名前が、一人、増えている。字は、あなたの、筆跡。船には、あなたしか、乗っていない。", duration: 5 },
        { type: "objective", text: "当直表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "touchoku", label: "当直表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "touchoku" }, volume: 0.6 },
        { type: "subtitle", text: "計器盤の針が、全て、「人」の目盛りを、指している。", duration: 5 },
        { type: "objective", text: "計器盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiki", label: "計器盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "keiki" }, volume: 0.6 },
        { type: "subtitle", text: "油さしの油が、赤い。床に、足跡が、機関の下から、続いている。", duration: 5 },
        { type: "objective", text: "油さしを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "abura", label: "油さしを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "abura" }, volume: 0.6 },
        { type: "subtitle", text: "主機関の隙間から、小さな、咳き込む声が、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機関の唸りが、突然、半分に落ちる。振動が、鼓動のように、遅くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kikanshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "主機関の陰に、機関士。油まみれの手で、計器を、何度も、叩いている。振り向いた顔は、のっぺりと、無い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kikanshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kikanshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kikanshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "機関が、轟音と共に停止する。暗闇の中、油まみれの機関士たちが、一斉に、歩み寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kikanshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kikanshi2", visible: false },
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
        { type: "lights", group: "fk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機関室の鉄の梯子を、誰かが、ゆっくり、下りてくる。靴の音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kikanshi2", visible: true },
        { type: "move", target: "kikanshi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kikanshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kikanshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kikanshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物船の機関室",
          text: "「当直、交代です」\n翌朝、貨物船は、無人のまま、漂流していた。機関室の当直表の最後の署名は、乾かない、赤い、あなたの名前だった。",
        },
      ],
    })),
  ],
};
