import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「棋院の対局室」の演出データ。
 * interact 連鎖、zone 発火、人影 taikyokusha / taikyokusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "igo-kaikan-ichiban-pop7",
  title: "棋院の対局室",
  intro: [
    "夜の囲碁会館。",
    "石を打つ、乾いた音。",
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
        { type: "subtitle", text: "夜の囲碁会館。対局室を、片づける。", duration: 5 },
        { type: "objective", text: "碁盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "goban", label: "碁盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "goban" }, volume: 0.6 },
        { type: "subtitle", text: "碁盤の石が、一手、増えている。置かれた位置は、あなたの足元の、真上。", duration: 5 },
        { type: "objective", text: "碁笥を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "goke", label: "碁笥を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "goke" }, volume: 0.6 },
        { type: "subtitle", text: "碁笥の石の数が、合わない。黒石が、一つ、人の歯に、すり替わっている。", duration: 5 },
        { type: "objective", text: "対局時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei4", label: "対局時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei4" }, volume: 0.6 },
        { type: "subtitle", text: "対局時計が、動く。残り時間は、「あと二分」。", duration: 5 },
        { type: "objective", text: "掛け軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛け軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の筆跡が、変わる。「負けた者は　盤に入る」。", duration: 5 },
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
        { type: "subtitle", text: "こつん、と、石を打つ音。碁盤の上に、白石が、一つ、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taikyokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "碁盤の向かいに、羽織姿の人影。正座して、うつむいたまま、白石を、摘んでいる。次の一手を、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taikyokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taikyokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taikyokusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "碁盤が、真っ二つに、割れる。黒石が、全て、目玉に、変わり、羽織の人影が、あなたの顔を、覗き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taikyokusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taikyokusha2", visible: false },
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
        { type: "lights", group: "ig", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "盤上の石が、増え続け、碁盤が、部屋の中心で、大きくなっていく。出口の前の畳が、せり上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ig", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taikyokusha2", visible: true },
        { type: "move", target: "taikyokusha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taikyokusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taikyokusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taikyokusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "棋院の対局室",
          text: "「参りました」\n翌朝、碁盤の黒石の一つが、あなたの瞳の色をしていた。対局記録には、あなたの名前が、載っていた。",
        },
      ],
    })),
  ],
};
