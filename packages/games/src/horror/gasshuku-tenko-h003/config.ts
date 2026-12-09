import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「合宿所の点呼」の演出データ。
 * 名簿 roster の interact、人影 boy / teacher、襖 exit-door、点呼の声（字幕と whisper）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gasshuku-tenko-h003",
  title: "合宿所の点呼",
  intro: [
    "合宿所の大部屋。布団が敷かれ、消灯前の点呼が始まる。",
    "名簿は二十名。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "合宿最後の夜。消灯前の点呼。名簿は二十名。", duration: 5 },
        { type: "objective", text: "名簿を確認する" },
      ],
    },
    {
      id: "roster",
      when: { type: "interact", target: "roster", label: "名簿を確認する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "roster" }, volume: 0.5 },
        { type: "subtitle", text: "名簿は二十名。末尾に、鉛筆の薄い文字で、二十一人目の名前。", duration: 5 },
        { type: "objective", text: "点呼を待つ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 55 },
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "「一番」「二番」……返事が揃っていく。二十番まで来て、もう一つ、小さな「はい」。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "boy",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "boy", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の暗がりに、小さな子。布団には入らない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "boy-gone",
      when: { type: "lookAway", target: "boy", minAngleDeg: 70 },
      requires: ["boy"],
      actions: [
        { type: "visible", target: "boy", visible: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後で、笑い声。", duration: 5 },
      ],
    },
    {
      id: "c2",
      when: { type: "time", at: 135 },
      requires: ["roster"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "「二十一番」誰も、そんな番号は呼んでいない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "「消灯」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "teacher", visible: true },
        { type: "move", target: "teacher", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "teacher", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "合宿所の点呼",
          text: "「二十一番、いるな」\n翌朝、合宿所の布団は二十一組、きれいに畳まれていた。\n点呼簿の最後の行は、あなたの字で埋まっていた。",
        },
      ],
    })),
  ],
};
