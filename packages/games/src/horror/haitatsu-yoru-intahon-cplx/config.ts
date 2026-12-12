import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜の訪問販売」の演出データ。
 * interact 連鎖、zone 発火、人影 hanbai / hanbai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haitatsu-yoru-intahon-cplx",
  title: "夜の訪問販売",
  intro: [
    "夜の自宅。",
    "遠くで、チャイム。",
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
        { type: "subtitle", text: "夜の自宅。玄関のチャイムが、鳴る。", duration: 5 },
        { type: "objective", text: "インターホンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "interhon", label: "インターホンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "interhon" }, volume: 0.6 },
        { type: "subtitle", text: "インターホンの画面。玄関前に、誰もいない。映像の隅に、後頭部だけ。", duration: 5 },
        { type: "objective", text: "玄関扉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tobira", label: "玄関扉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tobira" }, volume: 0.6 },
        { type: "subtitle", text: "居間の電話が、鳴る。取ると、「いま、お宅の、中に、います」。", duration: 5 },
        { type: "objective", text: "居間の電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa3", label: "居間の電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "denwa3" }, volume: 0.6 },
        { type: "subtitle", text: "玄関扉の覗き穴から、人の目。内側から、見ている。", duration: 5 },
        { type: "objective", text: "居間のカーテンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "curtain3", label: "居間のカーテンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "curtain3" }, volume: 0.6 },
        { type: "subtitle", text: "カーテンの向こうで、パンフレットを、めくる、音。", duration: 5 },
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
        { type: "subtitle", text: "チャイムが、ぴんぽん、と、鳴った。玄関の外には、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanbai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンの前に、スーツ姿の販売員。笑顔のまま、パンフレットを、差し出している。足は、床から、浮いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanbai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanbai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanbai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのチャイムが、同時に鳴り響く。販売員の笑顔が、裂けて、口が、耳元まで、開く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanbai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanbai2", visible: false },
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
        { type: "lights", group: "ih", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、勝手に、かかる。家中の、チャイムが、一斉に、鳴り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ih", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanbai2", visible: true },
        { type: "move", target: "hanbai2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanbai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanbai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanbai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜の訪問販売",
          text: "「契約ありがとう、ございました」\n翌朝、あなたの家の権利書に、見知らぬ署名。「契約者：あなた」。",
        },
      ],
    })),
  ],
};
