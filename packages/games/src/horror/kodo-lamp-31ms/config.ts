import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「坑道のカンテラ」の演出データ。
 * カンテラ lamp-1 の interact、坑内照明 group mine の消灯/復帰、人影 miner-1/2 / deep、出口 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kodo-lamp-31ms",
  title: "坑道のカンテラ",
  intro: [
    "閉山した炭鉱の見学坑道。懐中電灯だけが頼り。",
    "壁のカンテラが、点在している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.04, 0.04], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "閉山した炭鉱の見学坑道。壁のカンテラだけが、灯りだ。", duration: 5 },
        { type: "objective", text: "カンテラを確かめる" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "lamp-1", label: "カンテラを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lamp-1" }, volume: 0.5 },
        { type: "subtitle", text: "油は満ちている。火は、点いたり消えたりを繰り返している。", duration: 5 },
        { type: "objective", text: "奥へ進む" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "dark1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "lights", group: "mine", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "手前の灯りが一つ、消えた。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "back1",
      when: { type: "time", at: 66 },
      requires: ["dark1"],
      actions: [
        { type: "lights", group: "mine", on: true },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "miner-1", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "坑木の陰に、ヘルメットの人影。顔を向けていない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "miner-1", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "miner-1", visible: false },
        { type: "sound", sound: "rattle", at: { node: "cart" }, volume: 0.7 },
        { type: "subtitle", text: "トロッコの車輪が、ひとりでに、回った。", duration: 5 },
      ],
    },
    {
      id: "m2",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "miner-2", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "二人目。こちらを、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "m2-gone",
      when: { type: "lookAway", target: "miner-2", minAngleDeg: 70 },
      requires: ["m2"],
      actions: [
        { type: "visible", target: "miner-2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "lights", group: "mine", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "落盤の音。そして、静寂。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mine", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "deep", visible: true },
        { type: "move", target: "deep", to: [0, 0, 10], duration: 8 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "deep", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "deep" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "deep" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "坑道のカンテラ",
          text: "「上がり番、お疲れさま」\n翌朝、入坑札と出坑札の数は合っていた。\nただし、札の裏には、昨日の日付ではなく、百年前の日付が書かれていた。",
        },
      ],
    })),
  ],
};
