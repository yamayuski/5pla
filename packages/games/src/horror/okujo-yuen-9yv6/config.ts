import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋上遊園地」の演出データ。
 * 屋上灯 group roof、赤灯 group keeper、乗り物 ride1〜3（interact）、子供 child / 管理人 keeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "okujo-yuen-9yv6",
  title: "屋上遊園地",
  intro: [
    "閉店した百貨店の屋上遊園地。",
    "忘れ物を取りに来た。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.03, 0.04, 0.06], density: 0.012 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉店した百貨店の屋上遊園地。忘れ物を取りに、一人で上がってきた。", duration: 5 },
        { type: "objective", text: "屋上を一周する" },
      ],
    },
    {
      id: "sale",
      when: { type: "look", target: "sale", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "本日閉店、ありがとうございました。……「本日」の日付は、三十年前。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "ride1", label: "百円を入れる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "コインを入れると、パンダが、ゆっくり、揺れはじめた。……止まらない。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "ride2", label: "百円を入れる", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "visible", target: "child", visible: true },
        { type: "subtitle", text: "くるまが動き出した。座席に、小さな影が、乗っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "coin",
      when: { type: "time", at: 80 },
      unless: ["r1"],
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "背後で、百円玉の落ちる音。誰も、いないのに。", duration: 5 },
      ],
    },
    {
      id: "child-gone",
      when: { type: "lookAway", target: "child", minAngleDeg: 75 },
      requires: ["r2"],
      actions: [
        { type: "visible", target: "child", visible: false },
        { type: "sound", sound: "chime", at: "behind", volume: 0.7 },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "目を離すと、子供の影は、いない。笑い声だけが、後ろから。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "roof", on: false },
        { type: "lights", group: "keeper", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "keeper", visible: true },
        { type: "face", target: "keeper" },
        { type: "subtitle", text: "屋上の灯りが消え、奥だけが赤く光った。遊園地の管理人らしい人影が、立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "出口へ戻る" },
      ],
    },
    {
      id: "all",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "keeper" },
        { type: "sound", sound: "chime", at: "player", volume: 1.0 },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "すべての乗り物が、一斉に、動き出した。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋上遊園地",
          text: "翌朝、百貨店の管理人は言った。「屋上は、三十年前に閉鎖しました」。\nパンダの乗り物の百円玉入れには、あなたの名前が刻まれた、古い硬貨が入っていた。",
        },
      ],
    })),
  ],
};
