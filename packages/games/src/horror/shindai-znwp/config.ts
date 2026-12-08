import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「寝台個室」の演出データ。
 * 個室灯 group cabin、通路灯 group aisle、赤灯 group end、曇りガラスの影 shadow、車掌 conductor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shindai-znwp",
  title: "寝台個室",
  intro: [
    "寝台列車の個室で目が覚めた。",
    "通路の灯りが、うっすら。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.04, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "寝台列車の個室で目が覚めた。車内は静まり返っている。", duration: 5 },
        { type: "objective", text: "通路に出てみる" },
      ],
    },
    {
      id: "tk",
      when: { type: "look", target: "ticket", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "乗車区間：終点まで。……降りる駅の欄は、空白。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "sh1",
      when: { type: "zone", center: [0, 1.6, 8.5], radius: 2.5 },
      actions: [
        { type: "visible", target: "shadow", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "通路側の曇りガラスに、人影が、ひとつ、映っている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "sh-gone",
      when: { type: "lookAway", target: "pane", minAngleDeg: 75 },
      requires: ["sh1"],
      actions: [
        { type: "visible", target: "shadow", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "振り返ると、影は、いない。個室のドアの前に、ガラス越しの、影がある。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["sh1"],
      actions: [
        { type: "visible", target: "shadow", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "列車が停まった。ホームの音はしない。", duration: 5 },
      ],
    },
    {
      id: "pa",
      when: { type: "look", target: "pa", maxAngleDeg: 35, maxDistance: 10 },
      requires: ["sh1"],
      actions: [
        { type: "subtitle", text: "「次は、あなたの駅」。……そんな駅名は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "cabin", on: false },
        { type: "lights", group: "aisle", on: false },
        { type: "lights", group: "end", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "conductor", visible: true },
        { type: "face", target: "conductor" },
        { type: "subtitle", text: "車内灯が一斉に消え、通路の突き当たりだけが赤く点いた。車掌が、こちらを向いて立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "個室へ戻る" },
      ],
    },
    {
      id: "knock",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "conductor" },
        { type: "sound", sound: "knock", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "個室のドアが、外から、ノックされた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "conductor", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "conductor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "conductor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "寝台個室",
          text: "終点で、車掌は言った。「お客様、お降りです」。\n降りた先の駅名標に、あなたの名前が、書いてあった。",
        },
      ],
    })),
  ],
};
