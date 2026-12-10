import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃坑の坑口詰所」の演出データ。
 * 札掛け fudakake → anzento → denwa5 → tetsubira の interact 連鎖、zone 発火の青い灯り、人影 kofu / kofu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koudou-tsumesho-4m4i",
  title: "廃坑の坑口詰所",
  intro: [
    "閉山した炭鉱。",
    "坑道の奥から、風の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.035, 0.03], density: 0.04 },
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
        { type: "subtitle", text: "閉山した炭鉱の詰所。入坑札の点検を、始める。", duration: 5 },
        { type: "objective", text: "札掛けを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fudakake", label: "札掛けを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fudakake" }, volume: 0.6 },
        { type: "subtitle", text: "札は全て「入坑中」。最後の一枚に、あなたの名前が、新しく、彫られている。", duration: 5 },
        { type: "objective", text: "安全灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "anzento", label: "安全灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "anzento" }, volume: 0.6 },
        { type: "subtitle", text: "安全灯の炎が、青く、揺れる。ガスが、詰所に、流れ込んでいる。", duration: 5 },
        { type: "objective", text: "坑内電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa5", label: "坑内電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "denwa5" }, volume: 0.6 },
        { type: "subtitle", text: "坑内電話。「点呼、願います」。受話器の奥は、数百人の、息づかい。", duration: 5 },
        { type: "objective", text: "鉄扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tetsubira", label: "鉄扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tetsubira" }, volume: 0.6 },
        { type: "subtitle", text: "鉄扉が、内側から、叩かれる。叩く間隔が、あなたの、鼓動と、重なる。", duration: 5 },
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
        { type: "subtitle", text: "安全灯が、一斉に、青くなる。詰所の床が、坑道のように、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kofu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "詰所の隅に、煤けた坑夫。ヘルメットの灯りを、ずっと、こちらへ、向けている。顔は、石炭の色。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kofu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kofu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kofu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "坑口の鉄扉の隙間から、無数の坑夫の手。その中の一人が、這い出て、あなたの札を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kofu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kofu2", visible: false },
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
        { type: "lights", group: "kd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鉄扉が、ゆっくり、開く。中から、這う音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kofu2", visible: true },
        { type: "move", target: "kofu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kofu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kofu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kofu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃坑の坑口詰所",
          text: "「入坑、願います」\n翌朝、坑口の札掛けに、新しい札が、一枚。「入坑中」。裏には、あなたの背番号が、彫られていた。",
        },
      ],
    })),
  ],
};
