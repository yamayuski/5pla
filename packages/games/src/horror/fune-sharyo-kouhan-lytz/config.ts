import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カーフェリーの車両甲板」の演出データ。
 * 乗船記録 jousen → haichi → sendenwa → hatch の interact 連鎖、zone 発火のクラクション、人影 untensha / untensha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fune-sharyo-kouhan-lytz",
  title: "カーフェリーの車両甲板",
  intro: [
    "夜行のカーフェリー。",
    "遠くで、機関の低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.035, 0.04], density: 0.035 },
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
        { type: "subtitle", text: "夜行のカーフェリー。車両甲板の見回りを、する。", duration: 5 },
        { type: "objective", text: "乗船記録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jousen", label: "乗船記録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jousen" }, volume: 0.6 },
        { type: "subtitle", text: "乗船記録の台数が、一台、少ない。数えた台数は、一台、多い。余りの一台は、あなたの。", duration: 5 },
        { type: "objective", text: "配置図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haichi", label: "配置図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haichi" }, volume: 0.6 },
        { type: "subtitle", text: "配置図の隅に、赤い印。今夜の車は、全て、出航前から、積まれていた。", duration: 5 },
        { type: "objective", text: "船内電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sendenwa", label: "船内電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "sendenwa" }, volume: 0.6 },
        { type: "subtitle", text: "船内電話の受話器から、エンジンの唸り。「甲板、降りてはいけません」。女の声。", duration: 5 },
        { type: "objective", text: "ハッチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hatch", label: "ハッチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "ハッチの外から、海水の音。船体が、傾く。車が、一台、あなたの方へ、滑る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "甲板の全ての車のクラクションが、鳴る。ライトが、こちらへ、一斉に、向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untensha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外に並ぶ車の運転席に、全員、前を向いて座る影。エンジンは、止まっているのに、ライトだけが、点いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untensha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untensha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untensha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ハッチが、きしみ開き、車の列の間を、運転手の影が、一斉に、降りてくる。先頭は、あなたの車の、運転手。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untensha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untensha2", visible: false },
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
        { type: "lights", group: "fs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車の間から、足音が、連なって近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untensha2", visible: true },
        { type: "move", target: "untensha2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untensha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untensha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untensha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カーフェリーの車両甲板",
          text: "「降りてはいけません」\n翌朝、下船した車の一覧に、あなたの車があった。運転手の欄は、空欄だった。",
        },
      ],
    })),
  ],
};
