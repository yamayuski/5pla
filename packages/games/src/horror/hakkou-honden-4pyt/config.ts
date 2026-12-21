import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「発酵槽の第七槽」の演出データ。
 * interact 連鎖、zone 発火、人影 kakuhan-kage / kakuhan-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakkou-honden-4pyt",
  title: "発酵槽の第七槽",
  intro: [
    "夜の処理場。",
    "ぶくぶく、と、泡の音。",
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
        { type: "subtitle", text: "夜の処理場。攪拌機の点検を、する。", duration: 5 },
        { type: "objective", text: "攪拌機盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kakuhan", label: "攪拌機盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kakuhan" }, volume: 0.6 },
        { type: "subtitle", text: "攪拌機が、止まっているのに、槽の泡立ちは、止まらない。", duration: 5 },
        { type: "objective", text: "ガス検知器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gas", label: "ガス検知器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gas" }, volume: 0.6 },
        { type: "subtitle", text: "ガス検知器が、警報を、鳴らす。数値は、「呼気」と、表示。", duration: 5 },
        { type: "objective", text: "槽の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado5", label: "槽の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mado5" }, volume: 0.6 },
        { type: "subtitle", text: "槽の窓に、内側から、描かれた、人の指の筋。", duration: 5 },
        { type: "objective", text: "作業日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "作業日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "作業日誌の前任者の欄。「泡の中に、顔」で、途切れている。", duration: 5 },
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
        { type: "subtitle", text: "攪拌機の低い唸りの下から、泡の割れる、囁き声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakuhan-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "槽の窓の外、汚泥の水面から、起き上がる人影。粘る液を、滴らせながら、窓に、顔を、押し付ける。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakuhan-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakuhan-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakuhan-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "槽の窓が、内側から、割れる。泥の波と、数えきれない手が、制御室を、満たす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakuhan-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakuhan-kage2", visible: false },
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
        { type: "lights", group: "hh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "制御室のドアが、ガスで、ロックされる。窓の向こうで、何かが、立ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakuhan-kage2", visible: true },
        { type: "move", target: "kakuhan-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakuhan-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakuhan-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakuhan-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "発酵槽の第七槽",
          text: "「まぜてくれて、ありがとう」\n翌朝、第七槽の汚泥から、前任者の作業靴が、見つかった。",
        },
      ],
    })),
  ],
};
