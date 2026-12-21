import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「卓のひとり足りない」の演出データ。
 * interact 連鎖、zone 発火、人影 yonin / yonin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mahjong-shiro-tntu",
  title: "卓のひとり足りない",
  intro: [
    "閉店後の雀荘。",
    "牌を洗う音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "閉店後の雀荘。雀卓の、牌を片づける。", duration: 5 },
        { type: "objective", text: "雀卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taku", label: "雀卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "taku" }, volume: 0.6 },
        { type: "subtitle", text: "切られた牌が、全て、あなたの手牌と、同じ並び。待ちは、一つだけ。", duration: 5 },
        { type: "objective", text: "点棒入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenbo", label: "点棒入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenbo" }, volume: 0.6 },
        { type: "subtitle", text: "点棒入れの点数が、増えている。四人目の持ち点。「命」と書いてある。", duration: 5 },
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
        { type: "subtitle", text: "灰皿の煙草が、燃えている。火は、誰が、つけたのか。", duration: 5 },
        { type: "objective", text: "役表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yaku", label: "役表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "yaku" }, volume: 0.6 },
        { type: "subtitle", text: "役表の「役満」の欄に、赤ペンで、あなたの名前が、書き込まれている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牌を、切る音。かちり。誰も、座っていない、北家の席から。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yonin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雀卓の四人目の席に、背広の人影。牌を、静かに、切っている。あなたの待ち牌だけを。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yonin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yonin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yonin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雀卓の牌が、全て、人の目玉に変わる。四人目が、立ち上がり、「ロン」と、囁く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yonin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yonin2", visible: false },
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
        { type: "subtitle", text: "卓の四辺に、椅子が引かれる音。出口の扉の前にも、一脚、置かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yonin2", visible: true },
        { type: "move", target: "yonin2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yonin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yonin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yonin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "卓のひとり足りない",
          text: "「ロン。人和」\n翌朝、雀卓の上に、あなたの牌が、十三枚、残っていた。待ちは、あなたの、顔だった。",
        },
      ],
    })),
  ],
};
