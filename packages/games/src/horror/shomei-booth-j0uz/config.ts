import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「証明写真は四枚綴り」の演出データ。
 * 写真機 booth / slot の interact 連鎖、照明 group hall、影 shade の move。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shomei-booth-j0uz",
  title: "証明写真は四枚綴り",
  intro: [
    "駅前の地下通路。終電後の写真機が、青白く光っている。",
    "故障中の貼り紙が、斜めに剥がれかけている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 11] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "改札前の地下通路。故障中の貼り紙のある写真機が、勝手に光った。", duration: 5 },
        { type: "objective", text: "写真機を調べる" },
      ],
    },
    {
      id: "shot1",
      when: { type: "interact", target: "booth", label: "一枚目を撮る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "booth" }, volume: 0.7 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "フラッシュ。写真が出てきた。背景のカーテンは、閉じている。", duration: 5 },
        { type: "objective", text: "排出口を確認する" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "shot2",
      when: { type: "interact", target: "slot", label: "写真を取る", maxDistance: 3 },
      requires: ["shot1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "slot" }, volume: 0.6 },
        { type: "subtitle", text: "二枚目の写真。カーテンが、指一本ぶん開いている。撮った覚えはない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "shot3",
      when: { type: "time", at: 110 },
      requires: ["shot2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "booth" }, volume: 0.8 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "また、フラッシュ。三枚目はカーテンが半分開いて、中に、何か立っている。", duration: 5 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "idle",
      when: { type: "time", at: 100 },
      unless: ["shot2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "誰も触っていないのに、写真機が唸りはじめた。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "「四枚目を撮ります。お顔を枠に合わせてください」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shade", visible: true },
        { type: "move", target: "shade", to: [0, 0, 10.0], duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "lock", delay: 20 },
      actions: [
        { type: "move", target: "shade", to: [0, 0, 7], duration: 4 },
        { type: "face", target: "shade" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "証明写真は四枚綴り",
          text: "フラッシュ。\n翌朝、排出口には四枚綴りの写真が残っていた。\n四枚とも、あなたの背後に同じ顔が写っていた。",
        },
      ],
    })),
  ],
};
