import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電話交換局の夜勤台」の演出データ。
 * 交換台 kokandai → jack6 → tsuwa → headset の interact 連鎖、zone 発火のベル、人影 kokanshu / kokanshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "denwa-kokan-kyoku-3bci",
  title: "電話交換局の夜勤台",
  intro: [
    "深夜の交換局。",
    "古いリレーの音が、壁の奥で、規則正しく、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "深夜の交換局。通話の接続を確認する。", duration: 5 },
        { type: "objective", text: "交換台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kokandai", label: "交換台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kokandai" }, volume: 0.6 },
        { type: "subtitle", text: "一つだけ、点灯する回線。差し込むと、玄関のチャイムと、扉の開く音。", duration: 5 },
        { type: "objective", text: "ジャック盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jack6", label: "ジャック盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jack6" }, volume: 0.6 },
        { type: "subtitle", text: "ジャック盤に、自分で挿さるケーブル。差し先は、全て、あなたの家の番号。", duration: 5 },
        { type: "objective", text: "通話記録簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsuwa", label: "通話記録簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsuwa" }, volume: 0.6 },
        { type: "subtitle", text: "記録簿の最終行。「着信　あなた　通話時間　継続中」。", duration: 5 },
        { type: "objective", text: "ヘッドセットを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "headset", label: "ヘッドセットを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "headset" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドセットから、廊下を歩く足音。部屋の前で、止まる。ノックが、三度。", duration: 5 },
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
        { type: "subtitle", text: "全回線のベルが、一斉に鳴る。受話器の向こうから、あなたの寝息が、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kokanshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗い隅の予備の席に、先輩交換手。ヘッドセットをつけたまま、あなたの喋る言葉を、一語遅れで、繰り返している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kokanshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kokanshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kokanshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての回線ランプが灯る。ケーブルを引きずり、通話の相手が、交換台を這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kokanshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kokanshu2", visible: false },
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
        { type: "subtitle", text: "ケーブルが、床を這って、あなたの足に、巻きつく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kokanshu2", visible: true },
        { type: "move", target: "kokanshu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kokanshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokanshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokanshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電話交換局の夜勤台",
          text: "「通話時間　継続中」\n翌朝、交換局の最後の通話記録に、あなたの家からの着信が残っていた。通話は、まだ、切れていない。",
        },
      ],
    })),
  ],
};
