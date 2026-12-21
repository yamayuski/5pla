import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「街灯の貼り紙」の演出データ。
 * interact 連鎖、zone 発火、人影 sagashi / sagashi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "harigami-gaitou-vgx6",
  title: "街灯の貼り紙",
  intro: [
    "夜の住宅街。",
    "遠くで、風に鳴る紙の音。",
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
        { type: "subtitle", text: "夜の住宅街。電柱の貼り紙を、剥がして回る。", duration: 5 },
        { type: "objective", text: "電柱の貼り紙を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "denchu2", label: "電柱の貼り紙を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "denchu2" }, volume: 0.6 },
        { type: "subtitle", text: "貼り紙の写真の人物が、あなたに、少し、似ている。服装まで。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の貼り紙が、全て、同じ顔。日付は、今日。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jihanki2", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jihanki2" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の釣り銭口に、貼り紙。「あと少し」と、手書き。", duration: 5 },
        { type: "objective", text: "回覧板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kairan", label: "回覧板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kairan" }, volume: 0.6 },
        { type: "subtitle", text: "回覧板に、あなたの住所と、「在宅」の印。誰が、押した。", duration: 5 },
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
        { type: "subtitle", text: "貼り紙が、風もないのに、ひらり、と、めくれた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagashi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "自販機の明かりの下に、貼り紙を持つ、人影。貼り紙の顔が、あなたに、そっくり。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagashi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagashi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagashi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "電柱の貼り紙が、全て、同時に、剥がれ、舞う。持ち主の人影が、見つけた、と、笑い、襲いかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagashi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagashi2", visible: false },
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
        { type: "subtitle", text: "路地の両端に、貼り紙が、壁のように、貼られていく。逃げ道が、紙で、塞がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagashi2", visible: true },
        { type: "move", target: "sagashi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagashi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagashi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagashi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "街灯の貼り紙",
          text: "「みつけた」\n翌朝、電柱の貼り紙は、あなたの顔写真に、変わっていた。",
        },
      ],
    })),
  ],
};
