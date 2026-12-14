import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「バス車庫の最終点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 bs-un / bs-un2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bus-shako-seisou-w9-apxp",
  title: "バス車庫の最終点呼",
  intro: [
    "夜の車庫。",
    "アイドリングの、低い、振動。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜勤の清掃で、車庫に入る。", duration: 5 },
        { type: "objective", text: "バスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "basu", label: "バスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "basu" }, volume: 0.6 },
        { type: "subtitle", text: "降車ボタンが、ひとつ、点灯。「次、止まります」", duration: 5 },
        { type: "objective", text: "点呼台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenko", label: "点呼台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenko" }, volume: 0.6 },
        { type: "subtitle", text: "運賃箱に、小銭が落ちる音。誰も、乗っていない。", duration: 5 },
        { type: "objective", text: "運賃箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "unchin", label: "運賃箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "unchin" }, volume: 0.6 },
        { type: "subtitle", text: "点呼表に、乗務員名。あなたの名前に、チェック。", duration: 5 },
        { type: "objective", text: "洗車ブラシを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "burashi", label: "洗車ブラシを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "burashi" }, volume: 0.6 },
        { type: "subtitle", text: "洗車ブラシが、ひとりでに、回り出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "一台のバスの車内灯だけが、点いている。行先は、空白。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bs-un", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のバスの運転席。制帽の人影が、前を向いたまま、アクセルを、踏んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bs-un", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bs-un", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bs-un2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "バスのドアが開き、制帽の人影が、振り向いて、降りてくる。顔が、無い。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bs-un2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bs-un2", visible: false },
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
        { type: "lights", group: "bs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車庫のシャッターが降りる。全バスのエンジンが、一斉にかかる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bs-un2", visible: true },
        { type: "move", target: "bs-un2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bs-un2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bs-un2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bs-un2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "バス車庫の最終点呼",
          text: "「発車します」\n翌朝、無人のバスが、定刻に営業所を出る。運転席の制帽が、少し、あなたに、似ている。",
        },
      ],
    })),
  ],
};
