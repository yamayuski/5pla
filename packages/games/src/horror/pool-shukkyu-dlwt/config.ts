import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間の流水プール」の演出データ。
 * interact 連鎖、zone 発火、人影 oboreta / oboreta2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pool-shukkyu-dlwt",
  title: "夜間の流水プール",
  intro: [
    "閉園後のプール。",
    "水の流れる音。",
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
        { type: "subtitle", text: "閉園後のレジャープール。流水を、点検する。", duration: 5 },
        { type: "objective", text: "流れを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nagare", label: "流れを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagare" }, volume: 0.6 },
        { type: "subtitle", text: "浮き輪が、一つ、ゆっくり回ってくる。中に、足首。水面の下に、ある。", duration: 5 },
        { type: "objective", text: "浮き輪を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ukiwa", label: "浮き輪を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "ukiwa" }, volume: 0.6 },
        { type: "subtitle", text: "監視台の笛が、ひとりでに、鳴る。「プールから、あがってください」。", duration: 5 },
        { type: "objective", text: "監視台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanshi", label: "監視台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanshi" }, volume: 0.6 },
        { type: "subtitle", text: "排水口の格子に、髪の毛が、絡まっている。引くと、長い。どこまでも、長い。", duration: 5 },
        { type: "objective", text: "排水口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haisui", label: "排水口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "haisui" }, volume: 0.6 },
        { type: "subtitle", text: "水面に、足跡のような、泡。プールの中を、歩いて、くる。", duration: 5 },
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
        { type: "subtitle", text: "水面が、ざわ、と動き出す。流れは、止めたはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oboreta", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "プールサイドに、ずぶ濡れの人影。水を滴らせ、あなたの足元を、じっと、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oboreta", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oboreta", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oboreta2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "流水が、轟音とともに復活する。渦の中心から、無数の手が、あなたの足を、引き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oboreta2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oboreta2", visible: false },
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
        { type: "lights", group: "pl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "プールの水が、渦を巻く。出口の通路が、水に、浸かっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oboreta2", visible: true },
        { type: "move", target: "oboreta2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oboreta2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oboreta2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oboreta2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間の流水プール",
          text: "「いっしょに、泳ご」\n翌朝、流水プールの浮き輪の中に、あなたの靴と、折りたたまれた服が、揃っていた。水面は、静かだった。",
        },
      ],
    })),
  ],
};
