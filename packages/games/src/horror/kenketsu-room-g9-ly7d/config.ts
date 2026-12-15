import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「献血ルームの最後の一袋」の演出データ。
 * interact 連鎖、zone 発火、人影 kk-hito / kk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenketsu-room-g9-ly7d",
  title: "献血ルームの最後の一袋",
  intro: [
    "夜の献血ルーム。",
    "冷蔵庫の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "忘れたカバンを取りに、閉室後の献血ルームへ。", duration: 5 },
        { type: "objective", text: "採血ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bed", label: "採血ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中に、バッグが、整然と。全部のラベルが、あなたの血液型。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "reizoko", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "reizoko" }, volume: 0.6 },
        { type: "subtitle", text: "問診票の記入欄。あなたの筆跡。日付は、明日。", duration: 5 },
        { type: "objective", text: "問診票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monshin", label: "問診票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "monshin" }, volume: 0.6 },
        { type: "subtitle", text: "回収箱から、湿った、息づかい。", duration: 5 },
        { type: "objective", text: "回収箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaishu", label: "回収箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kaishu" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドのシーツに、人の形の、温かさ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベッドの横。血液バッグが、ひとつ、脈打っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のベッドに、寝ている人影。腕の管から、赤い液体が、ゆっくり、あなたの足元へ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベッドの人影が、管を引きちぎって、飛び起きる。腕の穴から、血が、勢いよく、噴く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kk-hito2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "自動ドアが、動かなくなる。照明が、赤く、脈打ち出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "move", target: "kk-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "献血ルームの最後の一袋",
          text: "「ご協力、ありがとうございました」\n翌朝、あなたの血液を受けた、誰かの検査結果。赤血球の隙間に、笑う、顔。",
        },
      ],
    })),
  ],
};
