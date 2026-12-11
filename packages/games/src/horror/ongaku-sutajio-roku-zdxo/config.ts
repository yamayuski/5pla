import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「録音スタジオのブース」の演出データ。
 * ミキサー mixer9 → booth → spk9 → rack9 の interact 連鎖、zone 発火のハウリング、人影 vocal / vocal2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ongaku-sutajio-roku-zdxo",
  title: "録音スタジオのブース",
  intro: [
    "深夜の録音スタジオ。",
    "機材のファンが、低く、唸っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.03 },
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
        { type: "subtitle", text: "深夜の録音スタジオ。録り直しを確認する。", duration: 5 },
        { type: "objective", text: "ミキサーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mixer9", label: "ミキサーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mixer9" }, volume: 0.6 },
        { type: "subtitle", text: "未使用トラックの波形。ブースの足音と、息づかい。一番最後に、あなたの名前の、ささやき。", duration: 5 },
        { type: "objective", text: "ブースの窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "booth", label: "ブースの窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "ブースのマイクが、揺れている。窓の内側に、息で、曇った跡が、広がる。", duration: 5 },
        { type: "objective", text: "スピーカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "spk9", label: "スピーカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "spk9" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーから、逆再生の声。巻き戻すと、「うしろ」と、聞こえる。", duration: 5 },
        { type: "objective", text: "レコード棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rack9", label: "レコード棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack9" }, volume: 0.6 },
        { type: "subtitle", text: "棚のテープが、全て、同じ日付。ラベルの曲名は、あなたの今夜の行動を、時刻つきで、記している。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全チャンネルのメーターが、振り切れる。ハウリングが、鼓膜を、貫く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "vocal", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブースの窓の向こうに、ヘッドホンの人影。マイクの前で、歌う形に、口を開けたまま、一音も、出していない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "vocal", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "vocal", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "vocal2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ブースの扉が開き、ヘッドホンのコードを引きずって、背の高い影が、歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "vocal2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "vocal2", visible: false },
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
        { type: "lights", group: "sj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ブースの扉が、防音ごと、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "vocal2", visible: true },
        { type: "move", target: "vocal2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "vocal2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vocal2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vocal2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "録音スタジオのブース",
          text: "「ブースに入らないでください」\n翌日のマスタリングで、エンジニアは、全曲の最後に、短い悲鳴が混ざっているのを、見つけた。声は、あなたの声だった。",
        },
      ],
    })),
  ],
};
