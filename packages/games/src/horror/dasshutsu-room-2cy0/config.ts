import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「脱出ゲーム会場の最終問題」の演出データ。
 * パネル panel-a/b/c の interact 連鎖、人影 player1 / host、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dasshutsu-room-2cy0",
  title: "脱出ゲーム会場の最終問題",
  intro: [
    "閉業した脱出ゲーム施設の最終部屋。",
    "パネルの光だけが、壁を照らしている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.04, 0.07], density: 0.01 },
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
        { type: "subtitle", text: "閉業した脱出ゲーム施設の、最終部屋。取材で入った。壁に、三つの謎のパネル。", duration: 5 },
        { type: "objective", text: "パネルを調べる" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "panel-a", label: "謎1を解く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "panel-a" }, volume: 0.6 },
        { type: "subtitle", text: "正解のチャイム。……どこかで、扉の開く音。「参加者が一名、入室しました」。", duration: 5 },
        { type: "objective", text: "次のパネルへ" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "panel-b", label: "謎2を解く", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "panel-b" }, volume: 0.6 },
        { type: "subtitle", text: "正解。「参加者が二名、入室しました」。部屋の人数表示が、増えていく。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "player1", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壁際に、参加者。ずっと、謎を解く手の形のまま、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "player1", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "player1", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "panel-c", label: "謎3を解く", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "panel-c" }, volume: 0.7 },
        { type: "subtitle", text: "正解。「全員で脱出してください」。出口の表示の数は、いまここにいる、人数と同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "h1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "host", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥のモニターの前に、進行役。マイク越しの声が、あなたの動きを、実況している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "h1-gone",
      when: { type: "lookAway", target: "host", minAngleDeg: 70 },
      requires: ["h1"],
      actions: [
        { type: "visible", target: "host", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "escape", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「制限時間は、ありません」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "escape", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "host", visible: true },
        { type: "move", target: "host", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "host", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "脱出ゲーム会場の最終問題",
          text: "「全員、揃いましたね」\n翌朝、施設の参加者名簿には、あなたの名前が、今日の日付で、一行追加されていた。",
        },
      ],
    })),
  ],
};
