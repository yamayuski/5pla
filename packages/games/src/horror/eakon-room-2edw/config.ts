import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「エアコンの設定温度」の演出データ。
 * リモコン remote / エアコン ac の interact と look、人影 lurker / drop、霧、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eakon-room-2edw",
  title: "エアコンの設定温度",
  intro: [
    "熱帯夜の六畳間。窓は閉めたまま。",
    "エアコンの設定温度を下げて眠りたい。",
  ],
  spawn: { position: [0, 1.5, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "熱帯夜の六畳間。エアコンのリモコンで、設定温度を下げる。", duration: 5 },
        { type: "objective", text: "リモコンを手に取る" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "remote", label: "設定温度を下げる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "remote" }, volume: 0.5 },
        { type: "sound", sound: "buzz", at: { node: "ac" }, volume: 0.5 },
        { type: "subtitle", text: "設定　22℃。ピッ、ピッ。押していないのに、さらに下がる。", duration: 5 },
        { type: "objective", text: "エアコンを見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "ac",
      when: { type: "look", target: "ac", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["r1"],
      actions: [
        { type: "subtitle", text: "設定　14℃。部屋の空気が、肌に刺さるほど冷たい。", duration: 5 },
        { type: "fog", density: 0.04, duration: 6 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "l1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "lurker", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンの陰に、人影。足元から、冷気が流れてくる。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "l1-gone",
      when: { type: "lookAway", target: "lurker", minAngleDeg: 70 },
      requires: ["l1"],
      actions: [
        { type: "visible", target: "lurker", visible: false },
        { type: "sound", sound: "buzz", at: { node: "ac" }, volume: 0.6 },
        { type: "subtitle", text: "設定　9℃。息が白い。", duration: 5 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "remote", label: "電源を切る", maxDistance: 3 },
      requires: ["ac"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "remote" }, volume: 0.6 },
        { type: "subtitle", text: "電源ボタンが効かない。表示は、「ずっといる」に変わった。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "room", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "冷気が、天井から降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "drop", visible: true },
        { type: "move", target: "drop", to: [0, 0, 3.8], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "drop", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "drop" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "drop" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "エアコンの設定温度",
          text: "翌朝、六畳間のエアコンは「冷房　0℃」の表示のまま止まっていた。\n室内は真夏なのに、ベッドのシーツだけが、霜で白かった。",
        },
      ],
    })),
  ],
};
