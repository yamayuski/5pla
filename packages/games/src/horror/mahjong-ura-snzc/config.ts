import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「麻雀荘の始発待ち」の演出データ。
 * 雀卓 taku → tenbou → haizara → tokei の interact 連鎖、zone 発火の牌音、人影 kyakumj / oyaji、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mahjong-ura-snzc",
  title: "麻雀荘の始発待ち",
  intro: [
    "始発待ちの麻雀荘。",
    "牌を混ぜる、乾いた音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "始発待ちの麻雀荘。最後の卓を、片付ける。", duration: 5 },
        { type: "objective", text: "雀卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taku", label: "雀卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "taku" }, volume: 0.6 },
        { type: "subtitle", text: "伏せた牌が、一枚、多い。並びが、人の顔の、目鼻の形。", duration: 5 },
        { type: "objective", text: "点棒入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenbou", label: "点棒入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenbou" }, volume: 0.6 },
        { type: "subtitle", text: "点棒の残りが、ちょうど、ゼロ。借りた点数は、あなたの、命の歳。", duration: 5 },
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
        { type: "sound", sound: "breath", at: { node: "haizara" }, volume: 0.6 },
        { type: "subtitle", text: "灰皿の煙草が、全部、あなたの吸った銘柄。吸い殻の数だけ、客が、座っている。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計は、始発の時刻で、止まっている。針が、一秒ごとに、逆に、戻る。", duration: 5 },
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
        { type: "subtitle", text: "牌を打つ音が、四方から、重なる。灯りが、卓の上だけ、残して、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyakumj", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "卓の脇に、麻雀客。全員、牌を握ったまま、手元の牌を、じっと、伏せて見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyakumj", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyakumj", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oyaji", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗い奥の席から、ゆっくり、立ち上がる、親父。顔は、点棒の影で、見えない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oyaji", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oyaji", visible: false },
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
        { type: "subtitle", text: "誰もいない席から、「ロン」と、声がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oyaji", visible: true },
        { type: "move", target: "oyaji", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oyaji", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyaji" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyaji" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "麻雀荘の始発待ち",
          text: "「ロン」\n翌朝、始発前の麻雀荘で、四人目の席は、空だった。卓の上に、あなたの財布と、一枚だけ、伏せた牌が、残っていた。",
        },
      ],
    })),
  ],
};
