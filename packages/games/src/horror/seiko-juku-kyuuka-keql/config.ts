import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「塾の自習室の指導」の演出データ。
 * interact 連鎖、zone 発火、人影 seito / seito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seiko-juku-kyuuka-keql",
  title: "塾の自習室の指導",
  intro: [
    "夜の学習塾。",
    "遠くで、ペンの音。",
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
        { type: "subtitle", text: "夜の学習塾。閉校後の自習室を、見回る。", duration: 5 },
        { type: "objective", text: "自習ブースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "buusu", label: "自習ブースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "buusu" }, volume: 0.6 },
        { type: "subtitle", text: "ブースのノートに、ペンの跡。内容は、あなたの、今日の行動。", duration: 5 },
        { type: "objective", text: "黒板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kokuban2", label: "黒板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kokuban2" }, volume: 0.6 },
        { type: "subtitle", text: "黒板に、チョークの粉が、舞う。書かれる、文字は、あなたの名前。", duration: 5 },
        { type: "objective", text: "成績表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seiseki", label: "成績表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "seiseki" }, volume: 0.6 },
        { type: "subtitle", text: "成績表の順位。一位から、最下位まで、全部、あなたの名前。", duration: 5 },
        { type: "objective", text: "壁の時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei4", label: "壁の時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei4" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計が、止まる。針は、閉室時刻。さらに、二十二時、逆戻り。", duration: 5 },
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
        { type: "subtitle", text: "ペンの走る音が、一瞬、聞こえて、止まった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のブースに、制服の生徒。ペンを、走らせ続け、ノートが、真っ黒。顔を、上げない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "黒板の文字が、全て、同時に、血で、書き換わる。ブースの生徒が、ペンを、逆手に、握り、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito2", visible: false },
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
        { type: "lights", group: "jk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "自習室の扉が、閉まる。黒板の文字が、あなたの、見ている前で、書き足される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito2", visible: true },
        { type: "move", target: "seito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "塾の自習室の指導",
          text: "「居残り、です」\n翌朝、自習室のブースに、あなたの名札。ノートは、全部、黒く、塗り潰されていた。",
        },
      ],
    })),
  ],
};
