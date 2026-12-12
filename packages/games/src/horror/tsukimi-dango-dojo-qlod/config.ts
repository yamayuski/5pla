import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「月見団子のお供え」の演出データ。
 * interact 連鎖、zone 発火、人影 tsukibito / tsukibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsukimi-dango-dojo-qlod",
  title: "月見団子のお供え",
  intro: [
    "十五夜の庭。",
    "虫の音が、止む。",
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
        { type: "subtitle", text: "十五夜の夜。縁側に、お供えを、並べる。", duration: 5 },
        { type: "objective", text: "お供えの台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "osonae", label: "お供えの台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "osonae" }, volume: 0.6 },
        { type: "subtitle", text: "団子を数える。十五個のはずが、十四個。皿に、小さな、噛み跡。", duration: 5 },
        { type: "objective", text: "ススキを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "susuki", label: "ススキを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "susuki" }, volume: 0.6 },
        { type: "subtitle", text: "ススキの穂が、庭の方へ、向いている。風は、縁側へ、吹いているのに。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "縁側の座布団に、あたたかい、くぼみ。さっきまで、誰か、座っていた。", duration: 5 },
        { type: "objective", text: "灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toro", label: "灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "toro" }, volume: 0.6 },
        { type: "subtitle", text: "庭の灯籠の火が、青く、揺れる。灯籠の傍に、影が、一つ。", duration: 5 },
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
        { type: "subtitle", text: "庭の草むらで、さく、と枯れ葉を踏む音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsukibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "庭の石灯籠の陰に、白い着物の人影。団子を、一つずつ、口に運び、噛む音だけが、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsukibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsukibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsukibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "月が、異様に、大きくなる。白い影が、団子の山ごと、あなたに、飛びかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsukibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsukibito2", visible: false },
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
        { type: "lights", group: "td", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "月が、雲に隠れる。縁側の雨戸が、一枚ずつ、閉まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "td", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsukibito2", visible: true },
        { type: "move", target: "tsukibito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsukibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsukibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsukibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "月見団子のお供え",
          text: "「ごちそうさま」\n翌朝、お供えの皿は、空だった。皿の底に、あなたの爪が、一枚、残されていた。",
        },
      ],
    })),
  ],
};
