import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社屋の資料室の棚卸し」の演出データ。
 * interact 連鎖、zone 発火、人影 kaisha-hito / kaisha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaisha-shiryou-shitsu-sankai-57fq",
  title: "社屋の資料室の棚卸し",
  intro: [
    "深夜の資料室。",
    "判子の押される音。",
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
        { type: "subtitle", text: "深夜の資料室。書類を、探す。", duration: 5 },
        { type: "objective", text: "書庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shoko", label: "書庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "shoko" }, volume: 0.6 },
        { type: "subtitle", text: "稟議書の承認欄に、あなたの印。起案日は、一年後。案件名は「あなたの、退職」。", duration: 5 },
        { type: "objective", text: "稟議書を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ringi", label: "稟議書を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ringi" }, volume: 0.6 },
        { type: "subtitle", text: "判子を押してみる。押された朱が、にじんで、人の指紋に、変わる。", duration: 5 },
        { type: "objective", text: "判子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hanko", label: "判子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hanko" }, volume: 0.6 },
        { type: "subtitle", text: "蛍光灯が、一本ずつ、消えていく。消えるたび、書庫の影が、一つ、増える。", duration: 5 },
        { type: "objective", text: "蛍光灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tube", label: "蛍光灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tube" }, volume: 0.6 },
        { type: "subtitle", text: "書庫の最下段の稟議書。「処分」の欄にチェック。対象、あなた。", duration: 5 },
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
        { type: "subtitle", text: "書庫の奥で、ぺた、ぺた、と、判子を押す音。他の社員は、とうに、帰った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaisha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書庫の列の陰、スーツの人影。うつむいたまま、書類に、判子を、押し続けている。音が、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaisha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaisha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaisha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書庫の書類が、一斉に、宙に、舞い上がる。スーツの人影が、顔を、上げる。顔が、あなたの、証明写真。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaisha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaisha-hito2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "資料室の鉄扉が、内側から、決裁済み、の札を、貼られる。書庫が、ゆっくり、通路を、せばめる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaisha-hito2", visible: true },
        { type: "move", target: "kaisha-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaisha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaisha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaisha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社屋の資料室の棚卸し",
          text: "「承認、いたします」\n翌朝、資料室の保存書類に、あなたの人事ファイルが、一冊、増えていた。最後の頁に、永久保存、の判子。",
        },
      ],
    })),
  ],
};
