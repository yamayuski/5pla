import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「秘湯の脱衣所」の演出データ。
 * interact 連鎖、zone 発火、人影 yuya / yuya2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-gaika-3rj6",
  title: "秘湯の脱衣所",
  intro: [
    "山奥の秘湯の脱衣所。",
    "遠くで、湯の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "山奥の秘湯。貸切の湯に、入る前の脱衣所。", duration: 5 },
        { type: "objective", text: "脱衣籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago", label: "脱衣籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "脱衣籠に、あなたの服。いつのまにか、綺麗に、畳まれている。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "taijuu", label: "体重計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "taijuu" }, volume: 0.6 },
        { type: "subtitle", text: "体重計が、あなたの重さより、もう一人分、重い。", duration: 5 },
        { type: "objective", text: "休憩の椅子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "isu7", label: "休憩の椅子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "isu7" }, volume: 0.6 },
        { type: "subtitle", text: "休憩の椅子が、濡れている。座面に、人の形の、跡。", duration: 5 },
        { type: "objective", text: "掛け時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei2", label: "掛け時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei2" }, volume: 0.6 },
        { type: "subtitle", text: "掛け時計の秒針が、止まる。針の影が、人の形に、見える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯の流れる音が、止まる。脱衣所の空気が、急に、冷える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuya", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯けむりの向こうに、白い人影。湯の中に、立ったまま、ガラス戸越しに、こちらへ、一歩ずつ、寄ってくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuya", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuya", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuya2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "脱衣所のガラス戸が、全て、内側から、一斉に、叩かれる。湯気の中の人影が、戸を、突き破る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuya2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuya2", visible: false },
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
        { type: "lights", group: "og", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ガラス戸の向こうの湯気から、ぱしゃり、と、濡れた足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "og", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuya2", visible: true },
        { type: "move", target: "yuya2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuya2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuya2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuya2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "秘湯の脱衣所",
          text: "「お湯加減、いかがですか」\n翌朝、秘湯の脱衣籠に、あなたの服だけが、畳まれていた。湯の底に、一足の、濡れた足跡が、続いていた。",
        },
      ],
    })),
  ],
};
