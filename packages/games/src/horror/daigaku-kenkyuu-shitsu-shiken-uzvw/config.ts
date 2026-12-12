import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「研究室の培養器」の演出データ。
 * interact 連鎖、zone 発火、人影 kenkyuu / kenkyuu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "daigaku-kenkyuu-shitsu-shiken-uzvw",
  title: "研究室の培養器",
  intro: [
    "夜の研究室。",
    "遠くで、機器の駆動音。",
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
        { type: "subtitle", text: "夜の大学の研究室。培養器を、チェックする。", duration: 5 },
        { type: "objective", text: "培養器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "baiyouki", label: "培養器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "baiyouki" }, volume: 0.6 },
        { type: "subtitle", text: "シャーレのコロニーが、目と鼻の位置に、広がっている。見覚えのある顔。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenbikyo", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenbikyo" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡の視野に、細胞。分裂する、たびに、あなたの名前を、形作る。", duration: 5 },
        { type: "objective", text: "実験台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jikken", label: "実験台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "jikken" }, volume: 0.6 },
        { type: "subtitle", text: "実験台の記録に、観察日誌。「被験者：あなた」。", duration: 5 },
        { type: "objective", text: "超低温冷凍庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reitou", label: "超低温冷凍庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "reitou" }, volume: 0.6 },
        { type: "subtitle", text: "冷凍庫から、霜の噴き出す音。中から、指で、叩く音。", duration: 5 },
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
        { type: "subtitle", text: "培養器の中で、かすかに、何かが、蠢いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenkyuu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "冷凍庫の前に、白衣の研究員。顕微鏡を、のぞき、「増えた」と、小声で、繰り返している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenkyuu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenkyuu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenkyuu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのシャーレの蓋が、一斉に、吹き飛ぶ。白衣の研究員の顔が、コロニーで、覆われて、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenkyuu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenkyuu2", visible: false },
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
        { type: "lights", group: "kk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "研究室の扉が、陰圧で、閉まる。培養器の中の顔が、一斉に、目を、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenkyuu2", visible: true },
        { type: "move", target: "kenkyuu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenkyuu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "研究室の培養器",
          text: "「サンプル、確保」\n翌朝、培養器の新しいシャーレに、ラベル。あなたの名前と、「経過観察」。",
        },
      ],
    })),
  ],
};
