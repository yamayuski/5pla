import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養魚場の生簀」の演出データ。
 * interact 連鎖、zone 発火、人影 yu-hito / yu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoshokujo-ikesu-yoru-ukabu-n6x-ht2p",
  title: "養魚場の生簀",
  intro: [
    "夜の養魚場。",
    "水の、細かい音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の養魚場。給餌の最後の見回り。", duration: 5 },
        { type: "objective", text: "生簀を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ikesu", label: "生簀を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ikesu" }, volume: 0.6 },
        { type: "subtitle", text: "生簀の水面に、浮かぶもの。数えると、魚が、全部、人間の指。", duration: 5 },
        { type: "objective", text: "餌の袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "esa", label: "餌の袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "餌の袋。ペレットが、白い、小さな、歯。", duration: 5 },
        { type: "objective", text: "小屋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koya2", label: "小屋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "koya2" }, volume: 0.6 },
        { type: "subtitle", text: "小屋の戸が、開いている。中に、水を滴らせた足跡。すべて、あなたの方へ。", duration: 5 },
        { type: "objective", text: "網を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ami", label: "網を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ami" }, volume: 0.6 },
        { type: "subtitle", text: "網の目に、長い黒髪が、絡んでいる。まだ、引かれている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ばしゃ。生簀の水面が、大きく、割れた。魚の背びれではない、白い、肩。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "生簀の向こう側、胴長の人影。網で、水面から、何かを、すくい続けている。すくうたび、水が、赤くなる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "網が、投げられる。ひゅん、とあなたの頭に被さる。引き寄せられ、人影の濡れた顔の、前へ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yu-hito2", visible: false },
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
        { type: "lights", group: "yu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "生簀の水位が、ぐんと上がり、通路が、水没する。出口の小道に、ぬれた足跡が、あふれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yu-hito2", visible: true },
        { type: "move", target: "yu-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養魚場の生簀",
          text: "「えさ、の、時間」\n翌朝、養魚場の生簀の魚の数が、ひとつ、増えていた。網ですくうと、制服の袖が、からんできた。",
        },
      ],
    })),
  ],
};
