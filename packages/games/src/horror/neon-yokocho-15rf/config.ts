import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ネオン看板の消えた路地」の演出データ。
 * interact 連鎖、zone 発火、人影 neon-hito / neon-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "neon-yokocho-15rf",
  title: "ネオン看板の消えた路地",
  intro: [
    "閉店後の飲み屋街。",
    "ネオンが、唸る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "閉店後の路地。看板の電源を、点検する。", duration: 5 },
        { type: "objective", text: "配電盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "haiden", label: "配電盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "点灯する看板の店名が、一文字ずつ、変わる。「あ」「な」「た」。", duration: 5 },
        { type: "objective", text: "看板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanban2", label: "看板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "kanban2" }, volume: 0.6 },
        { type: "subtitle", text: "室外機の唸りの中に、小さな、笑い声が、混じる。", duration: 5 },
        { type: "objective", text: "室外機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shitsugaiki", label: "室外機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shitsugaiki" }, volume: 0.6 },
        { type: "subtitle", text: "ビールケースの瓶に、赤い、口紅の跡。全ての瓶に、同じ形で。", duration: 5 },
        { type: "objective", text: "ビールケースを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biru", label: "ビールケースを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "biru" }, volume: 0.6 },
        { type: "subtitle", text: "配電盤の中、配線の間に、白い手が、挟まっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブレーカーを落とす。それでも、奥の看板だけが、ぶうん、と、光る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "neon-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "点灯する看板の光の中、ネオンの管のように細い人影。立っているのに、影が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "neon-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "neon-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "neon-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "路地の全ての看板が、一斉に、点灯。無数の人影が、光の中から、ぞろぞろと、歩き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "neon-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "neon-hito2", visible: false },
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
        { type: "lights", group: "ny", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "路地の入口の看板が、一つずつ、消える。出口の側だけが、ネオンの海に、沈む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ny", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "neon-hito2", visible: true },
        { type: "move", target: "neon-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "neon-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neon-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neon-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ネオン看板の消えた路地",
          text: "「あなた、おいで」\n翌朝、看板の電源は、全て、切れていた。ただ、一枚だけ、あなたの名前の、ネオンが、飾られていた。",
        },
      ],
    })),
  ],
};
