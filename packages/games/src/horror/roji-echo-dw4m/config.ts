import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路地の足音」の演出データ。
 * 足音の遅れ（音と字幕）、勝手口 backdoor、人影 walker / standing、入口 mouth。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "roji-echo-dw4m",
  title: "路地の足音",
  intro: [
    "終電後の帰り道。近道の路地に入る。",
    "自分の足音が、壁に反響している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.025 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電後の帰り道。近道の路地に入った。", duration: 5 },
        { type: "objective", text: "路地を抜ける" },
      ],
    },
    {
      id: "e1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "自分の足音の後ろに、もう一つ。振り向いても、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "stop",
      when: { type: "time", at: 75 },
      actions: [
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "立ち止まる。足音は、まだ続いている。……こちらに向かって。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
        { type: "visible", target: "walker", visible: true },
      ],
    },
    {
      id: "walker-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 70 },
      requires: ["stop"],
      actions: [
        { type: "visible", target: "walker", visible: false },
      ],
    },
    {
      id: "door",
      when: { type: "zone", center: [0, 0, 14], radius: 3 },
      actions: [
        { type: "sound", sound: "creak", at: { node: "backdoor" }, volume: 0.6 },
        { type: "subtitle", text: "勝手口の内側から、ノックが三回。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "lantern",
      when: { type: "look", target: "lantern", maxAngleDeg: 30, maxDistance: 10 },
      requires: ["door"],
      actions: [
        { type: "subtitle", text: "提灯の灯りが、人の形に揺れた。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "door", door: "mouth", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "mouth" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "alley", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "前は袋小路。後ろは、足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "alley", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "standing", visible: true },
        { type: "move", target: "standing", to: [0, 0, 14], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "standing", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路地の足音",
          text: "翌朝、路地の湿った地面に、足跡が一列だけ続いていた。\n出口に向かう足跡は二人分。入口に戻る足跡は、一つもなかった。",
        },
      ],
    })),
  ],
};
