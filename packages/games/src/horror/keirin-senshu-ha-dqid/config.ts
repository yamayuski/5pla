import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「競輪場の選手宿舎」の演出データ。
 * interact 連鎖、zone 発火、人影 senshu / senshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keirin-senshu-ha-dqid",
  title: "競輪場の選手宿舎",
  intro: [
    "競輪場の選手宿舎。",
    "遠くで、バンクの風切り音。",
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
        { type: "subtitle", text: "競輪場の選手宿舎。車番札を、配る。", duration: 5 },
        { type: "objective", text: "出走表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shussou", label: "出走表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shussou" }, volume: 0.6 },
        { type: "subtitle", text: "出走表の九番。選手名は、墨で、塗り潰されている。成績欄は、全て一着。", duration: 5 },
        { type: "objective", text: "車番札の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shaban", label: "車番札の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shaban" }, volume: 0.6 },
        { type: "subtitle", text: "九番の車番札だけ、手垢で、黒ずんでいる。裏に、血のしみ。", duration: 5 },
        { type: "objective", text: "自転車ラックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rack3", label: "自転車ラックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack3" }, volume: 0.6 },
        { type: "subtitle", text: "自転車ラックの九番目の自転車だけ、タイヤが、まだ回っている。", duration: 5 },
        { type: "objective", text: "洗面所の鏡を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagami7", label: "洗面所の鏡を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami7" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に、あなたが、九番のゼッケンを着けて映っている。振り向くと、着けていない。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、バンクを走る、チェーンの音。複数。近づいてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "senshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、ユニフォームの選手。壁を向いたまま、ローラー台を、漕ぐ足だけが、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "senshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "senshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "senshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廊下の全ての扉が、同時に開く。九台の自転車が、無人のまま、猛スピードで、向かってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "senshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "senshu2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "チェーンの音が、廊下の両端から、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "senshu2", visible: true },
        { type: "move", target: "senshu2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "senshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "競輪場の選手宿舎",
          text: "「九番、出走」\n翌日の第九レース。出走表の九番は、あなたの名前に書き換わっていた。完走した者は、いなかった。",
        },
      ],
    })),
  ],
};
