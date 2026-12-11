import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「食品工場の検品ライン」の演出データ。
 * モニター kenpin → belt9 → keiryo → reizo9 の interact 連鎖、zone 発火の逆回り、人影 kensa / kensa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokuhin-kojo-rain-zkio",
  title: "食品工場の検品ライン",
  intro: [
    "夜勤の食品工場。",
    "機械の唸りと、蒸気の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.09, 0.09], density: 0.02 },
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
        { type: "subtitle", text: "深夜の食品工場。検品ラインに立つ。", duration: 5 },
        { type: "objective", text: "検品モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenpin", label: "検品モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenpin" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの重量表示。一つだけ、人ひとり分。画像には、弁当の蓋が、内側から、押されている。", duration: 5 },
        { type: "objective", text: "コンベアを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "belt9", label: "コンベアを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "belt9" }, volume: 0.6 },
        { type: "subtitle", text: "コンベアの流れが速い。蓋の下から、指が、ゆっくり、出てくる。", duration: 5 },
        { type: "objective", text: "計量器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiryo", label: "計量器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "keiryo" }, volume: 0.6 },
        { type: "subtitle", text: "計量器の上に、勝手に載る弁当。針は、あなたの体重で、止まる。", duration: 5 },
        { type: "objective", text: "冷蔵扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reizo9", label: "冷蔵扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "reizo9" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵扉の内側に、無数の弁当。全ての蓋に、結露の指跡。ひとつだけ、扉に、顔がある。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンベアが、逆回りを始める。流れてくる全ての蓋が、中から、叩かれる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kensa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "白衣の検査員が、冷蔵扉の前で、背を向けて立つ。帽子から、黒い髪が、床まで、垂れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kensa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kensa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kensa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "冷蔵扉が開き、白い蒸気の中から、全身を弁当の蓋で覆った何かが、ずるずる、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kensa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kensa2", visible: false },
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
        { type: "lights", group: "kj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷蔵室から、蓋を引きずる音が、ゆっくり、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kensa2", visible: true },
        { type: "move", target: "kensa2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kensa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "食品工場の検品ライン",
          text: "「異物混入ゼロ」\n翌日、スーパーの棚に、あなたの名前の検品印が押された弁当が並んだ。蓋の下には、白衣の袖が、挟まっていた。",
        },
      ],
    })),
  ],
};
