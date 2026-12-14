import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「麻雀荘の四人目」の演出データ。
 * interact 連鎖、zone 発火、人影 mj-hito / mj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mahjong-yonin-me-r9k-g4jy",
  title: "麻雀荘の四人目",
  intro: [
    "深夜の雀荘。",
    "牌をまぜる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "深夜の雀荘。席に着く。", duration: 5 },
        { type: "objective", text: "雀卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "takku", label: "雀卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "takku" }, volume: 0.6 },
        { type: "subtitle", text: "点棒の数。三人は、ぴったり二万五千点。あなたは、「命」と、書いてある。", duration: 5 },
        { type: "objective", text: "点棒を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenbou", label: "点棒を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tenbou" }, volume: 0.6 },
        { type: "subtitle", text: "灰皿の吸い殻。三本とも、火がついたまま。吸っている人は、いない。", duration: 5 },
        { type: "objective", text: "灰皿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "haizara", label: "灰皿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "haizara" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計。針は、止まっている。時刻は、あなたの、起きた時間。", duration: 5 },
        { type: "objective", text: "壁の時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "壁の時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "伏せられた牌の一つが、めくれる。「白」。何も、書かれていない牌。それが、あなたの番。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ざらざらと、牌をかき混ぜる音。手は、誰も、動かしていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "卓のそばに座る人影。牌を、握りしめている。手の甲に、牌の模様が、浮いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "三人の人影が、同時に、立ち上がる。伏せていた牌を、いっせいに、返す。牌の絵柄は、全部、あなたの目。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mj-hito2", visible: false },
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
        { type: "lights", group: "mj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "雀荘の扉が、内側から、固く、閉じる。照明が、卓の真上の、一つだけに。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mj-hito2", visible: true },
        { type: "move", target: "mj-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "麻雀荘の四人目",
          text: "「ロン」\n翌朝、雀荘の卓には、牌が四人分。四つ目の手牌は、全部、白。なにも、描かれていなかった。",
        },
      ],
    })),
  ],
};
