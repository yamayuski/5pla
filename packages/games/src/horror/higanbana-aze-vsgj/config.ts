import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「彼岸花の畦道」の演出データ。
 * interact 連鎖、zone 発火、人影 higan-onna / higan-onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "higanbana-aze-vsgj",
  title: "彼岸花の畦道",
  intro: [
    "彼岸の夜。",
    "線香花火の、匂い。",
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
        { type: "subtitle", text: "彼岸の夜。畦道を、歩いて帰る。", duration: 5 },
        { type: "objective", text: "彼岸花の群れを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "higan", label: "彼岸花の群れを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "higan" }, volume: 0.6 },
        { type: "subtitle", text: "道標の文字が、読めない。ひらがなで、「かえれません」。", duration: 5 },
        { type: "objective", text: "道標を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "doukyo", label: "道標を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "doukyo" }, volume: 0.6 },
        { type: "subtitle", text: "祠の扉が、開いている。中は、空。底に、赤い花びらが、一面に、敷かれている。", duration: 5 },
        { type: "objective", text: "小さな祠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hokora", label: "小さな祠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hokora" }, volume: 0.6 },
        { type: "subtitle", text: "供え物の団子が、減っている。小さな歯形。", duration: 5 },
        { type: "objective", text: "供え物を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sonae", label: "供え物を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sonae" }, volume: 0.6 },
        { type: "subtitle", text: "花の群れの中、ざく、ざく、と、土を掘る音。", duration: 5 },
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
        { type: "subtitle", text: "振り返ると、さっき通った道の、彼岸花が、全部、こちらを、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "higan-onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "彼岸花の間、赤い着物の人影が、こちらに、背を向けて、立っている。足は、土に、埋まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "higan-onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "higan-onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "higan-onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "彼岸花が、一斉に、天井まで、伸びる。赤い花弁の一枚一枚が、目と、口に、変わる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "higan-onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "higan-onna2", visible: false },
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
        { type: "lights", group: "hg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、赤い花の茎で、びっしり、閉ざされる。花の群れが、窓を、覆う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "higan-onna2", visible: true },
        { type: "move", target: "higan-onna2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "higan-onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "higan-onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "higan-onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "彼岸花の畦道",
          text: "「おむかえに、きました」\n翌朝、畦道の彼岸花が、一本、多かった。根元に、あなたの靴が、埋まっていた。",
        },
      ],
    })),
  ],
};
