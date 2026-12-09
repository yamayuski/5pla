import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難所の名簿」の演出データ。
 * 名簿 ledger の interact、受付 desk の look、人影 sleeper / head、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinanjo-meibo-12tn",
  title: "避難所の名簿",
  intro: [
    "大雨の夜。避難した小学校の体育館。",
    "電気は点いているが、人の気配が薄い。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "subtitle", text: "大雨の夜。避難した小学校の体育館。まず、受付で名簿に記入する。", duration: 5 },
        { type: "objective", text: "名簿に記入する" },
      ],
    },
    {
      id: "led",
      when: { type: "interact", target: "ledger", label: "名簿に記入する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ledger" }, volume: 0.5 },
        { type: "subtitle", text: "あなたの名前の上に、同じ名字が三つ。「父」「母」「妹」と続柄まで。書いた覚えはない。", duration: 5 },
        { type: "objective", text: "毛布の列を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "sl",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "sleeper", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "毛布の下から、小さな寝息。数えると、毛布の列は五つ。人数は六人ぶん。", duration: 4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "sl-gone",
      when: { type: "lookAway", target: "sleeper", minAngleDeg: 70 },
      requires: ["sl"],
      actions: [
        { type: "visible", target: "sleeper", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "call",
      when: { type: "time", at: 130 },
      requires: ["led"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "「点呼を取ります」体育館の隅の誰かが言った。呼ばれたのは、あなたの家族の名前だけ。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "desk",
      when: { type: "look", target: "desk", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["led"],
      actions: [
        { type: "subtitle", text: "受付の係はいない。ただ、名簿のページが、風もないのにめくれ続けている。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "gym", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "放送が入る。「避難指示が、解除されました」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gym", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "head", visible: true },
        { type: "move", target: "head", to: [0, 0, 7], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "head", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "head" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "head" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難所の名簿",
          text: "「全員、そろいましたね」\n翌朝、避難所の名簿には、あなたの家族全員の名前が、赤い字で消されていた。\n消されていなかったのは、あなたの名前だけだった。",
        },
      ],
    })),
  ],
};
