import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物船の機関室」の演出データ。
 * interact 連鎖、zone 発火、人影 kikanshi / kikanshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fune-engine-room-kikan-h8bo",
  title: "貨物船の機関室",
  intro: [
    "夜の貨物船の機関室。",
    "遠くで、波の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の貨物船。機関室を、巡回する。", duration: 5 },
        { type: "objective", text: "主機関を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "engineM", label: "主機関を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "engineM" }, volume: 0.6 },
        { type: "subtitle", text: "主機関の脈動が、二重になる。もう一つの鼓動は、人間の心拍。", duration: 5 },
        { type: "objective", text: "圧力計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "atsuryoku", label: "圧力計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "atsuryoku" }, volume: 0.6 },
        { type: "subtitle", text: "圧力計の針が、あなたの脈と、同じ速さで、揺れる。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kogubako", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kogubako" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱の中に、錆びた鎖。先端に、手錠。内側に、あなたの名前。", duration: 5 },
        { type: "objective", text: "機関日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "機関日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "機関日誌の今夜の欄。「当直員　一名　帰還せず」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "エンジンの音が、一拍、狂う。別の鼓動が、混じった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kikanshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機関の陰に、油まみれの作業服。ハンマーで、機関を、叩いている。叩くたび、機関が、呻く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kikanshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kikanshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kikanshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "機関の全てが、一斉に、咆哮する。作業服の群れが、油の中から、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kikanshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kikanshi2", visible: false },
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
        { type: "lights", group: "fe", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機関室の水密扉が、一枚ずつ、閉まる。鼓動が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fe", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kikanshi2", visible: true },
        { type: "move", target: "kikanshi2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kikanshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kikanshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kikanshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物船の機関室",
          text: "「出港、します」\n翌朝、貨物船の機関日誌に、当直員が、一名、増えていた。名前は、あなた。船は、すでに、外洋に、出ていた。",
        },
      ],
    })),
  ],
};
