import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「共同洗面所の蛇口」の演出データ。
 * 蛇口 tap-1〜3 の interact 連鎖、鏡 mirror-4 の look、人影 brusher / tall、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senmen-ryo-cvjz",
  title: "共同洗面所の蛇口",
  intro: [
    "学生寮の夜。消灯前に、共同洗面所へ行く。",
    "蛇口の水が、少し出しっぱなしになっている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.07, 0.07], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "寮の夜。歯を磨きに、共同洗面所へ来た。", duration: 5 },
        { type: "objective", text: "蛇口を確かめる" },
      ],
    },
    {
      id: "tap1",
      when: { type: "interact", target: "tap-1", label: "蛇口を閉める", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tap-1" }, volume: 0.7 },
        { type: "subtitle", text: "出しっぱなしだった水を止めた。隣の蛇口が、静かに、水を出し始める。", duration: 5 },
        { type: "objective", text: "次の蛇口を閉める" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "tap2",
      when: { type: "interact", target: "tap-2", label: "蛇口を閉める", maxDistance: 3 },
      requires: ["tap1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tap-2" }, volume: 0.8 },
        { type: "subtitle", text: "三つ目の蛇口が開く。……閉めた分だけ、水が増えている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "b4",
      when: { type: "look", target: "mirror-4", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["tap1"],
      actions: [
        { type: "visible", target: "brusher", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "四つ目の鏡の前で、誰かが歯を磨いている。鏡には、顔がない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "b4-gone",
      when: { type: "lookAway", target: "brusher", minAngleDeg: 70 },
      requires: ["b4"],
      actions: [
        { type: "visible", target: "brusher", visible: false },
        { type: "sound", sound: "drip", at: { node: "tap-4" }, volume: 0.8 },
        { type: "subtitle", text: "歯ブラシの音が、すぐ後ろに移った。", duration: 5 },
      ],
    },
    {
      id: "tap3",
      when: { type: "interact", target: "tap-3", label: "蛇口を閉める", maxDistance: 3 },
      requires: ["tap2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tap-3" }, volume: 0.8 },
        { type: "subtitle", text: "水が、赤く濁っている。すぐに、透明に戻った。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "wash", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "四つの蛇口が、一斉に、全開になった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wash", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tall", visible: true },
        { type: "move", target: "tall", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tall", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "共同洗面所の蛇口",
          text: "「消灯の時間だ」\n翌朝、洗面所の床は水浸しだった。\n四つ目の鏡の前に、歯ブラシが一本だけ、まだ濡れて置かれていた。",
        },
      ],
    })),
  ],
};
