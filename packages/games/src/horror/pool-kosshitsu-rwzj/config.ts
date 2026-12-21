import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市民プールの更衣室」の演出データ。
 * ロッカー locker → bench2 → shower → pane の interact 連鎖、zone 発火の水位演出、人影 swimmer / lane、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pool-kosshitsu-rwzj",
  title: "市民プールの更衣室",
  intro: [
    "閉館後のプール。",
    "塩素の匂い、水の揺れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.06, 0.07], density: 0.03 },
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
        { type: "subtitle", text: "閉館後の更衣室。自分のロッカーを探す。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "locker", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "locker" }, volume: 0.6 },
        { type: "subtitle", text: "あなたのロッカーが、濡れている。中の服は、乾いたまま、水だけが、滴る。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench2", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "bench2" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの上の濡れた足跡が、ロッカーから、シャワー室へ。裸足で、小さい。", duration: 5 },
        { type: "objective", text: "シャワーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shower", label: "シャワーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shower" }, volume: 0.6 },
        { type: "subtitle", text: "誰もいないシャワーが、ひとりでに、出る。お湯。人肌の温度。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pane", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pane" }, volume: 0.6 },
        { type: "subtitle", text: "窓の向こうのプール。水面が、波打つ。底に、人が、仰向けに、並んでいる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "更衣室の床に、水が、満ちてくる。くるぶしまで、冷たい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "swimmer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロッカーの影に、水着の人影。髪から、水が、床へ。足元の水溜まりが、広がっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "swimmer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "swimmer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "lane", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の向こうの水面から、手が、ガラスを、押す。次の瞬間、更衣室の中。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "lane", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "lane", visible: false },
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
        { type: "lights", group: "pl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遠くの水面を、叩く音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "lane", visible: true },
        { type: "move", target: "lane", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "lane", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lane" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lane" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市民プールの更衣室",
          text: "「プール　点検異常なし」\n翌朝、更衣室の床は乾いていた。ただ、あなたのロッカーだけが、満水で、中から、鍵が、掛けられていた。",
        },
      ],
    })),
  ],
};
