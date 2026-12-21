import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間保育室の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 nh-hito / nh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kita-hoikuen-b4t-h0zc",
  title: "夜間保育室の点呼",
  intro: [
    "夜の保育室。",
    "ブロックの、崩れる音。",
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
        { type: "subtitle", text: "夜間保育のボランティア。就寝前の点呼をする。", duration: 5 },
        { type: "objective", text: "靴箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kutsubako", label: "靴箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kutsubako" }, volume: 0.6 },
        { type: "subtitle", text: "ブロックが、勝手に、積み上がる。誰も、触れていない。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "絵本棚の一冊が、勝手に開く。ページの絵が、この部屋。", duration: 5 },
        { type: "objective", text: "ブロックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "block", label: "ブロックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "block" }, volume: 0.6 },
        { type: "subtitle", text: "点呼の返事が、ひとつ多い。あなたの、すぐ後ろ。", duration: 5 },
        { type: "objective", text: "絵本棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ehon", label: "絵本棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ehon" }, volume: 0.6 },
        { type: "subtitle", text: "名簿に、新しい名前。あなたの名前。印は、「欠席」", duration: 5 },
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
        { type: "subtitle", text: "靴箱の靴が、十一足。名簿は、十人のまま。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の奥、小さな人影。ひとり、壁に向かって、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁を向いた小さな人影が、くるりと振り向く。顔が、大人の、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nh-hito2", visible: false },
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
        { type: "lights", group: "nh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の扉が、閉まり、鍵が、小さな手で、回される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nh-hito2", visible: true },
        { type: "move", target: "nh-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間保育室の点呼",
          text: "「せんせい、いちばん　さいごの　こ」\n翌朝、名簿は十一人。園児の靴箱に、大人用の、あなたの靴。",
        },
      ],
    })),
  ],
};
