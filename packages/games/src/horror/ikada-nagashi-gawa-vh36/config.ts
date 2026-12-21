import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「筏流しの組み木」の演出データ。
 * interact 連鎖、zone 発火、人影 ikada-hito / ikada-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ikada-nagashi-gawa-vh36",
  title: "筏流しの組み木",
  intro: [
    "夜の山の川。",
    "水の、流れる音。",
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
        { type: "subtitle", text: "山の川の夜。筏で、材木を、運ぶ。", duration: 5 },
        { type: "objective", text: "丸太を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "maruta", label: "丸太を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "maruta" }, volume: 0.6 },
        { type: "subtitle", text: "丸太の本数が、増えている。縛った縄は、ほどけていない。数だけ、増えた。", duration: 5 },
        { type: "objective", text: "竿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sao", label: "竿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "竿が、重い。水の中で、誰かが、握っている。", duration: 5 },
        { type: "objective", text: "縄を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nawa", label: "縄を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nawa" }, volume: 0.6 },
        { type: "subtitle", text: "縄の結び目が、すべて、人の指の形に、変わっている。", duration: 5 },
        { type: "objective", text: "角灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakuto", label: "角灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kakuto" }, volume: 0.6 },
        { type: "subtitle", text: "角灯の火が、水面に、二つ、映る。ひとつは、灯ではない。", duration: 5 },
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
        { type: "subtitle", text: "竿が、底に、触れない。川が、急に、深くなった。流れは、逆へ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ikada-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "筏の先頭に、蓑を被った人影。竿を、立てたまま、動かない。足元から、水が、滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ikada-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ikada-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ikada-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "川が、鳴る。蓑の下の顔が、こちらを向く。水草と、髪が、からまった、青白い顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ikada-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ikada-hito2", visible: false },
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
        { type: "lights", group: "ik", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "筏が、岸の見えない、水面の中央で、止まる。丸太の隙間から、白い手が、ゆっくり、這い上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ik", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ikada-hito2", visible: true },
        { type: "move", target: "ikada-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ikada-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ikada-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ikada-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "筏流しの組み木",
          text: "「のせて、おくれ」\n翌朝、筏の丸太の一本に、人の形の、くぼみができていた。それは、あなたと、同じ向きに、寝ていた。",
        },
      ],
    })),
  ],
};
