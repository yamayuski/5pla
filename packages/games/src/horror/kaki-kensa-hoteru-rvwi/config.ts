import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夏季のプール監視台」の演出データ。
 * interact 連鎖、zone 発火、人影 oyogi / oyogi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaki-kensa-hoteru-rvwi",
  title: "夏季のプール監視台",
  intro: [
    "閉館後のプール。",
    "遠くで、水の滴る音。",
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
        { type: "subtitle", text: "閉館後の屋内プール。監視台に、座る。", duration: 5 },
        { type: "objective", text: "監視台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kanshi", label: "監視台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kanshi" }, volume: 0.6 },
        { type: "subtitle", text: "水面の人影が、一人、増える。コースロープの間で、静止して、並ぶ。", duration: 5 },
        { type: "objective", text: "コースロープを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "course", label: "コースロープを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "course" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計が、逆回り。針が、プールの底へ、引かれる。", duration: 5 },
        { type: "objective", text: "壁の時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei3", label: "壁の時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tokei3" }, volume: 0.6 },
        { type: "subtitle", text: "ビート板が、勝手に、流れる。向かう先は、あなたの足元。", duration: 5 },
        { type: "objective", text: "ビート板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bito", label: "ビート板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "bito" }, volume: 0.6 },
        { type: "subtitle", text: "水面に、足音。水の上を、歩く、足音。", duration: 5 },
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
        { type: "subtitle", text: "水面に、ぽちゃん、と、輪が広がった。飛び込みは、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oyogi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "プールの向こう端に、水泳帽の人影。水面から、顔を半分出し、あなたを、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oyogi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oyogi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oyogi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プールの水面が、一斉に、盛り上がる。無数の手が、水から伸び、足首を、掴んで引きずる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oyogi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oyogi2", visible: false },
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
        { type: "lights", group: "pk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "プールの照明が、落ちる。更衣室の出入口が、水位とともに、沈む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oyogi2", visible: true },
        { type: "move", target: "oyogi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oyogi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyogi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyogi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夏季のプール監視台",
          text: "「泳ごう」\n翌朝、プールの水面に、あなたの水泳帽が、ひとつ、浮かんでいた。",
        },
      ],
    })),
  ],
};
