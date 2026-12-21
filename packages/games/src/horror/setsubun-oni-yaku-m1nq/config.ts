import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「節分の鬼役」の演出データ。
 * interact 連鎖、zone 発火、人影 setsu-oni / setsu-oni2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "setsubun-oni-yaku-m1nq",
  title: "節分の鬼役",
  intro: [
    "節分の夜。",
    "豆を撒く音が、遠い。",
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
        { type: "subtitle", text: "節分の夜。鬼役として、控室で待機する。", duration: 5 },
        { type: "objective", text: "鬼の面を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "omen", label: "鬼の面を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "omen" }, volume: 0.6 },
        { type: "subtitle", text: "台本の台詞が、書き換わっている。「鬼は、うち。福は、外」。", duration: 5 },
        { type: "objective", text: "豆の升を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "masu", label: "豆の升を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "masu" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中の面が、笑っている。自分は、笑っていない。", duration: 5 },
        { type: "objective", text: "台本を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daihon", label: "台本を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daihon" }, volume: 0.6 },
        { type: "subtitle", text: "豆の升の豆が、一粒ずつ、目玉に、変わっている。", duration: 5 },
        { type: "objective", text: "控室の鏡を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagami", label: "控室の鏡を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "面が、外れない。顔の皮が、引きつる。", duration: 5 },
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
        { type: "subtitle", text: "面をつけた。外から、豆を打つ音。内側に、何かが、貼りついた感触。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "setsu-oni", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "控室の隅、本物の鬼の面と、同じ顔の人影。こちらの面を、じっと、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "setsu-oni", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "setsu-oni", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "setsu-oni2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "控室の壁一面に、鬼の面が、貼りつく。すべての面が、口を、開け、あなたを呑み込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "setsu-oni2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "setsu-oni2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "控室の戸が、外から、豆で、塞がれる。外から、「鬼は、そと」の声が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "setsu-oni2", visible: true },
        { type: "move", target: "setsu-oni2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "setsu-oni2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "setsu-oni2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "setsu-oni2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "節分の鬼役",
          text: "「おに、は、うち」\n翌朝、控室の鏡の前に、鬼の面が、一つ。その裏側に、あなたの顔が、貼りついていた。",
        },
      ],
    })),
  ],
};
