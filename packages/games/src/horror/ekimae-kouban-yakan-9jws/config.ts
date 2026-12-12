import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「交番の夜勤」の演出データ。
 * interact 連鎖、zone 発火、人影 shin / shin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ekimae-kouban-yakan-9jws",
  title: "交番の夜勤",
  intro: [
    "夜の交番。",
    "遠くで、電車の音。",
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
        { type: "subtitle", text: "夜の駅前交番。一人で、夜勤につく。", duration: 5 },
        { type: "objective", text: "事務机を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsukue", label: "事務机を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "机の遺失物届。落とし主は、あなた。届出日は、明日の日付。", duration: 5 },
        { type: "objective", text: "遺失物の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ishitsu", label: "遺失物の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ishitsu" }, volume: 0.6 },
        { type: "subtitle", text: "遺失物の棚に、あなたの財布、鍵、時計。全部、タグ付き。「拾得者　不明」。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の尋ね人。顔写真が、あなた。「最後に目撃された場所　この交番」。", duration: 5 },
        { type: "objective", text: "電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denwa2", label: "電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "denwa2" }, volume: 0.6 },
        { type: "subtitle", text: "電話の受話器から、息遣い。「迷子です」と、あなたの声で。", duration: 5 },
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
        { type: "subtitle", text: "外の街灯が、チカチカと、点滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交番の入口に、制服姿の人影。帽子を深く被り、敬礼の姿勢のまま、動かない。足元から、水が、滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "電話が一斉に鳴る。敬礼の人影が、帽子を上げると、顔は、遺失物の山のように、ぐちゃぐちゃだった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shin2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "交番の外の街灯が、全て、消える。扉の前に、人影が、立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shin2", visible: true },
        { type: "move", target: "shin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "交番の夜勤",
          text: "「お預かり、します」\n翌朝、交番には誰もおらず、遺失物の棚に、あなたの制帽だけが、増えていた。",
        },
      ],
    })),
  ],
};
