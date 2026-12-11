import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「魚市場の冷凍倉庫」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku9 / kyaku10、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seika-yogoshi-4qij",
  title: "魚市場の冷凍倉庫",
  intro: [
    "夜明け前の魚市場の冷凍倉庫。",
    "遠くで、冷却機の唸り。",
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
        { type: "subtitle", text: "夜明け前の魚市場。冷凍倉庫の在庫を、確認する。", duration: 5 },
        { type: "objective", text: "冷凍マグロを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "maguro", label: "冷凍マグロを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "maguro" }, volume: 0.6 },
        { type: "subtitle", text: "マグロの尾が、一本、多い。尾の付け根に、五本の、足の指。", duration: 5 },
        { type: "objective", text: "競り台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seri", label: "競り台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seri" }, volume: 0.6 },
        { type: "subtitle", text: "競り台帳に、「出荷待ち　一体」。品名の欄は、あなたの、名前。", duration: 5 },
        { type: "objective", text: "吊り下げフックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hook", label: "吊り下げフックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hook" }, volume: 0.6 },
        { type: "subtitle", text: "吊り下げフックに、湿った人の服が、一枚。まだ、体温が、ある。", duration: 5 },
        { type: "objective", text: "氷の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "koori", label: "氷の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "koori" }, volume: 0.6 },
        { type: "subtitle", text: "氷の山の中に、目。氷越しに、こちらを、追っている。", duration: 5 },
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
        { type: "subtitle", text: "倉庫の冷却機が、一際、大きく唸る。吐く息が、真っ白に、凍る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku9", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "吊るされたマグロの影に、人。霜だらけの体で、ぶら下がったまま、顔だけが、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku9", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku9", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku10", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "吊るされた全ての魚が、一斉に、人の形に、ほどける。霜の裸が、ぶら下がったまま、一斉に、ぐるりと、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku10", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku10", visible: false },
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
        { type: "lights", group: "sy2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷凍倉庫の扉が、外から、ゆっくり、閉められていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku10", visible: true },
        { type: "move", target: "kyaku10", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku10", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku10" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku10" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "魚市場の冷凍倉庫",
          text: "「次の、競りです」\n翌朝、魚市場の競りに、新しい一本が、出された。値札は、あなたの、年齢。尾の先に、あなたの、指輪が、はまっていた。",
        },
      ],
    })),
  ],
};
