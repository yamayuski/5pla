import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜勤コールセンターの保留」の演出データ。
 * 電話 phone-a/b/c の interact 連鎖、人影 agent / supervisor、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "callcenter-yakin-364d",
  title: "夜勤コールセンターの保留",
  intro: [
    "夜勤のコールセンター。",
    "保留ランプが、一つずつ、点灯している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.05, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜勤のコールセンター。今夜のフロアは、あなたひとり。保留ランプの確認から始める。", duration: 5 },
        { type: "objective", text: "電話を確かめる" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "phone-a", label: "電話を取る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "phone-a" }, volume: 0.6 },
        { type: "subtitle", text: "「あの、後ろの席の内線番号、教えてもらえますか」。ブースの後ろに、席はない。", duration: 5 },
        { type: "objective", text: "次の電話を取る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "phone-b", label: "電話を取る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "phone-b" }, volume: 0.7 },
        { type: "subtitle", text: "「さっきの方、まだ、そこにいますか」。受話器越しに、背後の息づかい。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "agent", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の席に、オペレーター。ヘッドセットを付けて、無言で、頷いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "agent", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "agent", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "phone-c", label: "電話を取る", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "phone-c" }, volume: 0.8 },
        { type: "subtitle", text: "「あなたの席の番号は、いま、通話中の人数と、同じです」。ボードの数字は、1。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "supervisor", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "通路に、スーパーバイザー。腕時計を指し、「休憩は、ありません」と口だけで言う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "supervisor", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "supervisor", visible: false },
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
        { type: "lights", group: "floor", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全回線が、一斉に鳴った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "floor", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "agent", visible: true },
        { type: "move", target: "agent", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "agent", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "agent" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "agent" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜勤コールセンターの保留",
          text: "「お電話、ありがとうございます。担当は、わたくしです」\n翌朝の通話記録には、あなたの内線番号から、朝まで続く、無言の着信が残っていた。",
        },
      ],
    })),
  ],
};
