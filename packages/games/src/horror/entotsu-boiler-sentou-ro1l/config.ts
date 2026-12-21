import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銭湯の煙突ボイラー」の演出データ。
 * interact 連鎖、zone 発火、人影 boiler-hito / boiler-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "entotsu-boiler-sentou-ro1l",
  title: "銭湯の煙突ボイラー",
  intro: [
    "閉店間際のボイラー室。",
    "火の爆ぜる音。",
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
        { type: "subtitle", text: "閉店間際のボイラー室。最後の湯を、沸かす。", duration: 5 },
        { type: "objective", text: "ボイラーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boiler", label: "ボイラーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "boiler" }, volume: 0.6 },
        { type: "subtitle", text: "圧力計の針が、振り切れて、戻らない。釜の中で、何かが、叩いている。", duration: 5 },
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
        { type: "sound", sound: "thud", at: { node: "atsuryoku" }, volume: 0.6 },
        { type: "subtitle", text: "薪の山の下に、煤まみれの、足跡。小さい子供の大きさ。", duration: 5 },
        { type: "objective", text: "薪の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "maki", label: "薪の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "maki" }, volume: 0.6 },
        { type: "subtitle", text: "煙突の戸に、内側から、手のひらの跡が、点く。", duration: 5 },
        { type: "objective", text: "煙突の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "entotsu", label: "煙突の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "entotsu" }, volume: 0.6 },
        { type: "subtitle", text: "湯加減を伝える、女湯の壁の向こうの声。「ぬるい」", duration: 5 },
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
        { type: "subtitle", text: "火を入れると、煙突の奥から、深く、息を吸う音が、した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "boiler-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "煙突の戸の前に、煤だらけの人影。戸の内側から、出てきたように、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "boiler-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "boiler-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "boiler-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "煙突の戸が、開く。煤の中から、無数の腕が、伸び、あなたを、釜へ、引く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "boiler-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "boiler-hito2", visible: false },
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
        { type: "lights", group: "eb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "炉の火が、一斉に、消える。ボイラー室の扉が、熱で、歪み、開かない。煙突が、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "boiler-hito2", visible: true },
        { type: "move", target: "boiler-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "boiler-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boiler-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boiler-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銭湯の煙突ボイラー",
          text: "「もっと、あつく」\n翌朝、煙突の底から、煤にまみれた、あなたの靴が、片方だけ、見つかった。",
        },
      ],
    })),
  ],
};
