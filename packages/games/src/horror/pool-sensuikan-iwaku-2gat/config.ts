import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「潜水の訓練プール」の演出データ。
 * interact 連鎖、zone 発火、人影 diver / diver2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pool-sensuikan-iwaku-2gat",
  title: "潜水の訓練プール",
  intro: [
    "夜の室内プール。",
    "水面が、静かに揺れる。",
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
        { type: "subtitle", text: "夜のダイビング用プール。機材を、確認する。", duration: 5 },
        { type: "objective", text: "ボンベを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bombe", label: "ボンベを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bombe" }, volume: 0.6 },
        { type: "subtitle", text: "残圧計の針が、ゆっくり、ゼロへ。誰も、使っていないのに。", duration: 5 },
        { type: "objective", text: "レギュレーターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "regu", label: "レギュレーターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "regu" }, volume: 0.6 },
        { type: "subtitle", text: "レギュレーターから、泡の音。誰かが、吸っている。", duration: 5 },
        { type: "objective", text: "ウェットスーツを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "wet", label: "ウェットスーツを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "wet" }, volume: 0.6 },
        { type: "subtitle", text: "ウェットスーツが、一着、濡れている。持ち主は、とうに、いない。", duration: 5 },
        { type: "objective", text: "予備のタンクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tank2", label: "予備のタンクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tank2" }, volume: 0.6 },
        { type: "subtitle", text: "プールの底に、人影。ゆっくり、手を、こちらへ、振っている。", duration: 5 },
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
        { type: "subtitle", text: "プールの水面が、一度だけ、大きく、揺れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "diver", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "プールサイドに、ウェットスーツの人影。マスクの中は、真っ黒。水が、足元から、滴り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "diver", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "diver", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "diver2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プールの水面が、一気に、せり上がる。底から、ダイバーの群れが、泡と共に、浮かび上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "diver2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "diver2", visible: false },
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
        { type: "lights", group: "ps", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "プールの水位が、上がる。プールサイドが、足元まで、水に、浸かる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ps", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "diver2", visible: true },
        { type: "move", target: "diver2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "diver2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "潜水の訓練プール",
          text: "「息が、続きますか」\n翌朝、プールの底から、ボンベが一本見つかった。バルブは開いていて、残圧は、ゼロ。ラベルに、あなたの名前が、あった。",
        },
      ],
    })),
  ],
};
