import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「救急車の待機所」の演出データ。
 * 記録 shutsudo → kyuumusen → ambu → stretcher の interact 連鎖、zone 発火のサイレン、人影 taiin / kanja2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kinkyuu-ambulance-7q1d",
  title: "救急車の待機所",
  intro: [
    "深夜の救急待機所。",
    "遠くで、実際のサイレンが、近づいて、通り過ぎる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.04, 0.04], density: 0.025 },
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
        { type: "subtitle", text: "深夜の待機所。出動記録を整理する。", duration: 5 },
        { type: "objective", text: "出動記録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shutsudo", label: "出動記録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shutsudo" }, volume: 0.6 },
        { type: "subtitle", text: "本日の欄に、一件。現場の住所は、この待機所。傷病者の欄は、空白。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyuumusen", label: "無線を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kyuumusen" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、通報の声。「すぐ来てください。後ろに、います」。声は、あなた。", duration: 5 },
        { type: "objective", text: "救急車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ambu", label: "救急車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ambu" }, volume: 0.6 },
        { type: "subtitle", text: "救急車の後部扉が、内側から叩かれる。血圧計の電子音が、止まらない。", duration: 5 },
        { type: "objective", text: "ストレッチャーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stretcher", label: "ストレッチャーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stretcher" }, volume: 0.6 },
        { type: "subtitle", text: "ストレッチャーのベルトが、締められている。人ひとり分の、温もりが、残っている。", duration: 5 },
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
        { type: "subtitle", text: "庫内の全てのサイレンが、重なって鳴り響く。回転灯が、赤く、壁を、舐める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taiin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車庫の暗がりに、救急隊員の姿。ストレッチャーの横で、搬送する患者の脈を、取り続けている。患者の姿は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taiin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taiin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ストレッチャーの白いシーツが、ゆっくり、盛り上がる。起き上がった何かが、床へ降りる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja2", visible: false },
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
        { type: "lights", group: "am", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "後部扉が、ゆっくり、開く。中から、這い出す音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "am", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja2", visible: true },
        { type: "move", target: "kanja2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "救急車の待機所",
          text: "「出動　1件」\n翌朝の記録に、深夜の一件が追加されていた。傷病者の欄には、あなたの名前。搬送先は、記載がなかった。",
        },
      ],
    })),
  ],
};
