import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「渡船の最終便」の演出データ。
 * interact 連鎖、zone 発火、人影 tosen-kyaku / tosen-kyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tosen-saishuubin-jug3",
  title: "渡船の最終便",
  intro: [
    "夜の渡し舟。",
    "水の音が、近い。",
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
        { type: "subtitle", text: "夜の川。無人の渡船で、対岸へ。", duration: 5 },
        { type: "objective", text: "舵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaji", label: "舵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kaji" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数が、四名から、五名に。新しい名前の筆跡は、水に濡れて、にじんでいる。", duration: 5 },
        { type: "objective", text: "乗船名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo", label: "乗船名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の火が、青くなる。船室の影が、一人分、多い。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "浮き輪に、手形。濡れた指が、掴んで、離さなかった跡。", duration: 5 },
        { type: "objective", text: "浮き輪を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ukiwa", label: "浮き輪を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ukiwa" }, volume: 0.6 },
        { type: "subtitle", text: "船の下から、こつ、こつ、と、誰かが、船底を叩く。", duration: 5 },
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
        { type: "subtitle", text: "舵が、ひとりでに、切れる。船が、対岸ではなく、川の真ん中へ、向かっていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tosen-kyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船室の隅、いつの間にか座っている、濡れた服の乗客。水が、床に、滴り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tosen-kyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tosen-kyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tosen-kyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船室が、人で、いっぱいになる。全員、濡れて、全員、こちらを、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tosen-kyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tosen-kyaku2", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "船が、止まる。出口の戸の外は、岸ではなく、真っ暗な水面だった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tosen-kyaku2", visible: true },
        { type: "move", target: "tosen-kyaku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tosen-kyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tosen-kyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tosen-kyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "渡船の最終便",
          text: "「まだ、乗れます」\n翌朝、渡船の名簿には、あなたの名前が、墨で、書き足されていた。",
        },
      ],
    })),
  ],
};
