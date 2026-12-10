import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「植物工場の育成室」の演出データ。
 * 育成棚 ikusei → suiso → ctrl → hako2 の interact 連鎖、zone 発火のLED変色、人影 tantou / namae、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokubutsu-ikuseishitsu-bfeh",
  title: "植物工場の育成室",
  intro: [
    "無人の植物工場。",
    "LEDの、低い、唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.05, 0.08], density: 0.015 },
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
        { type: "subtitle", text: "無人の植物工場。夜間の育成室で、水を点検する。", duration: 5 },
        { type: "objective", text: "育成棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ikusei", label: "育成棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ikusei" }, volume: 0.6 },
        { type: "subtitle", text: "奥のレタスが、数えるたび、一列ずつ、手前へ。根が、人の指の形。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suiso", label: "水槽を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suiso" }, volume: 0.6 },
        { type: "subtitle", text: "水槽の底に、髪の毛が、揺れる。水温は、人肌。栄養液の色が、赤い。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ctrl", label: "モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ctrl" }, volume: 0.6 },
        { type: "subtitle", text: "制御モニターの育成記録。「収穫予定：本日。対象：一名」。", duration: 5 },
        { type: "objective", text: "収穫箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hako2", label: "収穫箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hako2" }, volume: 0.6 },
        { type: "subtitle", text: "収穫箱に、あなたの靴のサイズの、足跡が、びっしり。根が、足首に、巻きつく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "LEDが、紫に、変わる。育成棚の葉が、一斉に、こちらへ、向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tantou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の間に、白衣の人影。苗を手にしたまま、あなたに背を向けて、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tantou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tantou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "namae", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "育成棚の奥から、レタスのような葉に覆われた人影が、ぬるりと、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "namae", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "namae", visible: false },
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
        { type: "lights", group: "sk3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚の奥から、葉のこすれる音が、波のように、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "namae", visible: true },
        { type: "move", target: "namae", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "namae", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "namae" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "namae" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "植物工場の育成室",
          text: "「本日の収穫」\n翌朝、出荷されたレタスの箱に、一本だけ、あなたの髪の色の、葉があった。誰も、気づかなかった。",
        },
      ],
    })),
  ],
};
