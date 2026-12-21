import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「霊柩車の回送」の演出データ。
 * interact 連鎖、zone 発火、人影 reikyu-yurei / reikyu-yurei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "reikyuusha-sougi-og0u",
  title: "霊柩車の回送",
  intro: [
    "夜の葬儀社。",
    "エンジン音だけが、響く。",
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
        { type: "subtitle", text: "夜の葬儀社。霊柩車で、回送する。", duration: 5 },
        { type: "objective", text: "ハンドルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "handle", label: "ハンドルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "handle" }, volume: 0.6 },
        { type: "subtitle", text: "バックミラーに、後部座席。誰も、座っていないのに、座席が、人の形に、沈んでいる。", duration: 5 },
        { type: "objective", text: "バックミラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror", label: "バックミラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "運行表の積載欄。「空」の字の上から、「一名」と、書き直されている。", duration: 5 },
        { type: "objective", text: "棺を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kan", label: "棺を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kan" }, volume: 0.6 },
        { type: "subtitle", text: "棺の窓が、内側から、曇る。指で、なぞった跡。", duration: 5 },
        { type: "objective", text: "運行表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "unkou", label: "運行表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "unkou" }, volume: 0.6 },
        { type: "subtitle", text: "棺の蓋の隙間から、長い髪が、一筋、垂れている。", duration: 5 },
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
        { type: "subtitle", text: "エンジンをかける。後ろの棺が、こつ、と、中から、一度、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "reikyu-yurei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車の外、街灯の下、喪服の人影が、じっと、こちらを、見ている。ずっと、同じ向き。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "reikyu-yurei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "reikyu-yurei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "reikyu-yurei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棺の蓋が、跳ね上がる。白装束の人影が、棺から、起き上がる。無数の、手を、伸ばして。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "reikyu-yurei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "reikyu-yurei2", visible: false },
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
        { type: "lights", group: "rk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車のドアが、ロックされる。ルームミラーの中、棺の蓋が、ゆっくり、開いていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "reikyu-yurei2", visible: true },
        { type: "move", target: "reikyu-yurei2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "reikyu-yurei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reikyu-yurei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reikyu-yurei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "霊柩車の回送",
          text: "「おくって、くれる」\n翌朝、霊柩車の運転席には、あなたの、手袋が、残されていた。棺は、満杯だった。",
        },
      ],
    })),
  ],
};
