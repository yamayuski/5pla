import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「糖尿病外来の検査室」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja5 / kanja6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tounyou-kentei-q9uc",
  title: "糖尿病外来の検査室",
  intro: [
    "夜の検査室。",
    "遠くで、心電図の音。",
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
        { type: "subtitle", text: "夜の病院。検査室の機器を、点検する。", duration: 5 },
        { type: "objective", text: "測定器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sokutei", label: "測定器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sokutei" }, volume: 0.6 },
        { type: "subtitle", text: "測定器の画面。「残り　九十九」。数字が、一つずつ、減っていく。", duration: 5 },
        { type: "objective", text: "採血椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saiketsu", label: "採血椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "saiketsu" }, volume: 0.6 },
        { type: "subtitle", text: "採血椅子の肘掛けに、手首を縛った、跡。ゴムの管が、まだ温かい。", duration: 5 },
        { type: "objective", text: "試験管ラックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rack", label: "試験管ラックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack" }, volume: 0.6 },
        { type: "subtitle", text: "試験管ラックの検体の名札。全て、あなたの氏名。採取日時は、全て、これから。", duration: 5 },
        { type: "objective", text: "検体冷蔵庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reizo3", label: "検体冷蔵庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reizo3" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中。血液のパックに、「O型　あなた　期限　今夜」。", duration: 5 },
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
        { type: "subtitle", text: "冷蔵庫の中から、試験管の触れ合う、かちゃ、という音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "検査室の隅に、患者衣の人影。腕を差し出したまま、動かない。腕から、黒い血が、床に、滴る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての試験管が、一斉に割れる。腕を差し出していた患者が、針を握り、突進してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja6", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "測定器のカウントが、ゼロに近づく。検査室の扉が、外から、施錠される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja6", visible: true },
        { type: "move", target: "kanja6", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "糖尿病外来の検査室",
          text: "「結果が出ました」\n翌朝、検査室の測定器には、あなたの氏名と、「陽性」の二文字が、残されていた。",
        },
      ],
    })),
  ],
};
