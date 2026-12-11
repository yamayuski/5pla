import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜の公園の公衆トイレ」の演出データ。
 * 点検表 checksheet → kagami5 → yougu → kosshitsu の interact 連鎖、zone 発火の水音、人影 onnanoko / onnanoko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koen-toilet-gcgd",
  title: "夜の公園の公衆トイレ",
  intro: [
    "夜の公園の公衆トイレ。",
    "遠くで、犬の遠吠え。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.06, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "夜の公園の公衆トイレ。清掃の点検を、する。", duration: 5 },
        { type: "objective", text: "チェック表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "checksheet", label: "チェック表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "checksheet" }, volume: 0.6 },
        { type: "subtitle", text: "点検表。今夜の欄に「個室　四」。昨夜までは「三」。署名は、前の清掃員。故人。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami5", label: "鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kagami5" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映る個室のドアが、一つ多い。振り向くと、ドアは、四つ。鏡では、五つ。", duration: 5 },
        { type: "objective", text: "用具入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yougu", label: "用具入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "yougu" }, volume: 0.6 },
        { type: "subtitle", text: "用具入れの中の、モップが濡れている。床には、小さな、足跡が、個室へ、続く。", duration: 5 },
        { type: "objective", text: "個室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kosshitsu", label: "個室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kosshitsu" }, volume: 0.6 },
        { type: "subtitle", text: "個室のドアが、一枚ずつ、内側からノックされる。ノックの数は、あなたの鼓動と、重なる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トイレの水が、全ての個室で、一斉に、流れる。照明が、点滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "onnanoko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "個室の下の隙間に、小さな、赤い靴。ドアが、内側から、一度だけ、ノックされる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "onnanoko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "onnanoko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "onnanoko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての個室のドアが、同時に開く。便器の中から、濡れた髪の少女が、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "onnanoko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "onnanoko2", visible: false },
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
        { type: "lights", group: "kt3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "個室のドアの下から、濡れた髪が、床を這う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "onnanoko2", visible: true },
        { type: "move", target: "onnanoko2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "onnanoko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onnanoko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onnanoko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜の公園の公衆トイレ",
          text: "「見つけた」\n翌朝、公衆トイレの点検表に、個室の数「五」と書かれていた。五番目のドアには、あなたの名前の札が、貼られていた。",
        },
      ],
    })),
  ],
};
