import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公園の公衆トイレの蛾」の演出データ。
 * interact 連鎖、zone 発火、人影 ga-h / ga-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ga-gaitou-toilet-caz9",
  title: "公園の公衆トイレの蛾",
  intro: [
    "夜の公園のトイレ。",
    "羽音と、蛍光灯の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の公園の公衆トイレ。清掃を、する。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "senmen", label: "洗面台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "senmen" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に、蛾の鱗粉。拭いても、拭いても、人の手の形に、浮かび上がる。", duration: 5 },
        { type: "objective", text: "個室のドアを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kosshitsu", label: "個室のドアを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kosshitsu" }, volume: 0.6 },
        { type: "subtitle", text: "個室のドアが、一つだけ、閉まっている。下の隙間から、羽音が、漏れている。", duration: 5 },
        { type: "objective", text: "蛍光灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keikou", label: "蛍光灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keikou" }, volume: 0.6 },
        { type: "subtitle", text: "蛍光灯に群がる蛾が、増える。羽音が、囁き声に、変わる。聞き取れる。あなたの名前。", duration: 5 },
        { type: "objective", text: "ブラシを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "brush", label: "ブラシを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "brush" }, volume: 0.6 },
        { type: "subtitle", text: "ブラシの毛に、白い粉。粉は、蛾の、羽の鱗粉。ブラシが、勝手に、床を、擦り出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蛍光灯が、ちりちり、鳴る。蛾の影が、壁を、這う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ga-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蛍光灯の下に、蛾が、集まって、人の形に、見える。形が、ゆっくり、床に、降りてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ga-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ga-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ga-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蛍光灯が、爆ぜる。無数の蛾が、人の形に、集まり、羽音の嵐で、あなたの顔を、覆いつくす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ga-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ga-h2", visible: false },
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
        { type: "lights", group: "gg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "蛍光灯が、一本ずつ、蛾に、覆われる。トイレの出口が、蛾の群れで、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ga-h2", visible: true },
        { type: "move", target: "ga-h2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ga-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ga-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ga-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公園の公衆トイレの蛾",
          text: "「あかり、ちょうだい」\n翌朝、公衆トイレの蛍光灯の下に、蛾の死骸が、人の形に、積もっていた。あなたの背丈だった。",
        },
      ],
    })),
  ],
};
