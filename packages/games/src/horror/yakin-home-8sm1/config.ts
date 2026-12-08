import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜勤の巡回」の演出データ。
 * 廊下灯 group hall、コールランプ group call、呼出盤 panel、チェック表 check（interact）、人影 walker / resident。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakin-home-8sm1",
  title: "夜勤の巡回",
  intro: [
    "介護施設の夜勤。",
    "巡回の時間だ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 9] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "subtitle", text: "介護施設の夜勤。二時間おきの居室巡回の時間だ。", duration: 5 },
        { type: "objective", text: "居室を順に見回る" },
      ],
    },
    {
      id: "chk",
      when: { type: "interact", target: "check", label: "異常なしに印をつける", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "異常なし。……チェック表の最終行に、書いた覚えのない文字。「たすけて」", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "call",
      when: { type: "time", at: 55 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "ナースコールが鳴った。表示盤は「104号室」。……104は、空室だ。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "panel",
      when: { type: "look", target: "panel", maxAngleDeg: 35, maxDistance: 12 },
      requires: ["call"],
      actions: [
        { type: "subtitle", text: "104号室、呼出中。呼び出しは、三十分前からずっと、続いている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "walk",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "廊下の奥を、寝間着の入居者が、ゆっくり、歩いている。……全員、部屋にいるはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "walk-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 70 },
      requires: ["walk"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "振り返ると、誰も、いない。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "lights", group: "call", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "resident", visible: true },
        { type: "face", target: "resident" },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "104号室を確認する" },
        { type: "subtitle", text: "廊下の灯りが落ち、突き当たりのコールランプだけが赤く点いた。空室の前に、誰かが立っている。", duration: 5 },
      ],
    },
    {
      id: "bell",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "resident" },
        { type: "sound", sound: "chime", at: "player", volume: 1.0 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "すべての居室のナースコールが、一斉に、鳴りはじめた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "resident", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜勤の巡回",
          text: "翌朝の引き継ぎで、施設長は言った。「104号室は、二年前に閉鎖しました」。\n夜勤の記録簿に、あなたの巡回記録は、一件もなかった。",
        },
      ],
    })),
  ],
};
