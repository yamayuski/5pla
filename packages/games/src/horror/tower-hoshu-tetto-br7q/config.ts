import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉄塔保守の最後の一段」の演出データ。
 * interact 連鎖、zone 発火、人影 hoshuin / hoshuin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tower-hoshu-tetto-br7q",
  title: "鉄塔保守の最後の一段",
  intro: [
    "夜の送電鉄塔。",
    "遠くで、電線の唸り。",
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
        { type: "subtitle", text: "夜の送電鉄塔。保守足場を、登る。", duration: 5 },
        { type: "objective", text: "工具袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kougu", label: "工具袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kougu" }, volume: 0.6 },
        { type: "subtitle", text: "下の足場から、金属を踏む音。自分の足音の、一拍遅れで、昇ってくる。", duration: 5 },
        { type: "objective", text: "安全帯の固定具を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "anzen", label: "安全帯の固定具を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "anzen" }, volume: 0.6 },
        { type: "subtitle", text: "安全帯の固定具が、勝手に、一つ、外れている。ロックは、確かに、掛けた。", duration: 5 },
        { type: "objective", text: "点検札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "satsu", label: "点検札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "satsu" }, volume: 0.6 },
        { type: "subtitle", text: "点検札の「十三基目」。昨日の日付で、あなたの署名が、すでに、ある。", duration: 5 },
        { type: "objective", text: "碍子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gaishi", label: "碍子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gaishi" }, volume: 0.6 },
        { type: "subtitle", text: "碍子が、青白く、光る。放電の音が、人の声に、聞こえる。", duration: 5 },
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
        { type: "subtitle", text: "風が、止まった。送電線の唸りだけが、頭の上に、響く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hoshuin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足場の上に、作業服の人影。手すりに、足をかけ、身を、乗り出している。下を、覗き込むように。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hoshuin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hoshuin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hoshuin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足場の全ての段が、一斉に軋む。下から、作業服の群れが、無数に、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hoshuin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hoshuin2", visible: false },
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
        { type: "lights", group: "tt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "下の足場が、一段ずつ、外されていく。降りる道が、なくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hoshuin2", visible: true },
        { type: "move", target: "hoshuin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hoshuin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshuin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshuin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉄塔保守の最後の一段",
          text: "「おつかれさま」\n翌朝、鉄塔の最上段に、作業帽が一つ、結びつけられていた。作業帽の内側に、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
