import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「物流倉庫のフォークリフト」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin7 / sagyoin8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "souko-fork-1ofp",
  title: "物流倉庫のフォークリフト",
  intro: [
    "夜間の物流倉庫。",
    "遠くで、フォークリフトの警告音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜間の物流倉庫。フォークリフトを、点検する。", duration: 5 },
        { type: "objective", text: "パレットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "pallet", label: "パレットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pallet" }, volume: 0.6 },
        { type: "subtitle", text: "パレットの包みの奥から、息。荷札なし。宛先なし。重量は、あなたと、同じ。", duration: 5 },
        { type: "objective", text: "荷札機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nafuda4", label: "荷札機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "nafuda4" }, volume: 0.6 },
        { type: "subtitle", text: "荷札機が、勝手に、ラベルを、吐く。宛先は、あなたの家。送り主は、あなた。", duration: 5 },
        { type: "objective", text: "フォークリフトを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fork", label: "フォークリフトを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "fork" }, volume: 0.6 },
        { type: "subtitle", text: "フォークリフトのエンジンが、かかる。誰も、乗っていない。", duration: 5 },
        { type: "objective", text: "点検表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenken", label: "点検表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenken" }, volume: 0.6 },
        { type: "subtitle", text: "点検表の最後の行。「荷物は、動く。数えるな」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "倉庫の奥から、フォークリフトの、警告ブザーが、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の列の向こうに、作業員。ヘルメットの下から、ずっと、荷札を、読み上げる声。宛先は、あなたの家。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのパレットが、同時に、崩れる。包みを破って、無数の腕が、あなたの足を、掴んだ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin8", visible: false },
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
        { type: "lights", group: "sf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ブザーの音が、倉庫の暗闇から、真後ろに、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin8", visible: true },
        { type: "move", target: "sagyoin8", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "物流倉庫のフォークリフト",
          text: "「お届け物です」\n翌朝、あなたの家に、荷札のない、人の大きさの荷物が、届いた。差出人の欄には、あなたの名前が、あった。",
        },
      ],
    })),
  ],
};
