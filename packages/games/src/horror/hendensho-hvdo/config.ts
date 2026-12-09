import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「変電所の唸り」の演出データ。
 * 制御盤 panel の interact、点検札 tag-2 の look、人影 worker / tall、フェンス戸 gate、霧。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hendensho-hvdo",
  title: "変電所の唸り",
  intro: [
    "山あいの無人変電所。巡回当番は、あなた一人。",
    "変圧器の唸りだけが、闇に響いている。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 9] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "無人変電所の夜間巡回。変圧器の点検札に署名して回る。", duration: 5 },
        { type: "objective", text: "制御盤を確認する" },
      ],
    },
    {
      id: "panel",
      when: { type: "interact", target: "panel", label: "制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "panel" }, volume: 0.5 },
        { type: "subtitle", text: "全回線、正常。ただ、人感センサーの欄だけが「一名」から「二名」になっている。", duration: 5 },
        { type: "objective", text: "変圧器を点検する" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "tag",
      when: { type: "look", target: "tag-2", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["panel"],
      actions: [
        { type: "subtitle", text: "署名欄の筆跡が、あなたのものと全く同じ。書いた覚えはない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "変圧器の陰に作業服の人影。唸りに合わせて、肩が上下している。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "唸りが、すぐ後ろに移った。", duration: 5 },
      ],
    },
    {
      id: "fog",
      when: { type: "time", at: 140 },
      actions: [
        { type: "fog", density: 0.05, duration: 6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "yard", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "唸りが、止んだ。静寂の中で、呼吸だけが聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yard", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tall", visible: true },
        { type: "move", target: "tall", to: [0, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tall", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "変電所の唸り",
          text: "翌朝、点検札の署名は全部で四枚に増えていた。\n四枚目の日付は、明日の日付だった。",
        },
      ],
    })),
  ],
};
