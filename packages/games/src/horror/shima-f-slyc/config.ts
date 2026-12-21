import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人島の漂着ログ」の演出データ。
 * interact 連鎖、zone 発火、人影 sm-hito / sm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shima-f-slyc",
  title: "無人島の漂着ログ",
  intro: [
    "夜の無人島の浜辺。",
    "波音、風の音。",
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
        { type: "subtitle", text: "嵐の翌朝。無人島の浜辺で、目を覚ます。", duration: 5 },
        { type: "objective", text: "流木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ryuuboku", label: "流木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ryuuboku" }, volume: 0.6 },
        { type: "subtitle", text: "焚き火跡から、煙が、一筋、立つ。", duration: 5 },
        { type: "objective", text: "焚き火跡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "takibi", label: "焚き火跡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "takibi" }, volume: 0.6 },
        { type: "subtitle", text: "旗が、風もないのに、ひらりと揺れる。", duration: 5 },
        { type: "objective", text: "救難信号の旗を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hata", label: "救難信号の旗を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "波打ち際に、足跡が、ひとつずつ、増えていく。", duration: 5 },
        { type: "objective", text: "岩の裂け目を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "iwa", label: "岩の裂け目を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "iwa" }, volume: 0.6 },
        { type: "subtitle", text: "岩の裂け目から、息遣い。", duration: 5 },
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
        { type: "subtitle", text: "流木に、日付を刻んだ線。三十本。あなたが、数えたのは、二日。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "岩場の暗がり。ぼろぼろの服の人影が、焚き火跡の方を、向いたまま、膝をついている。背格好が、あなたと同じ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、あなたの声で、笑い、四つん這いで、浜辺を、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sm-hito2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "波が、岩場の出口を、塞ぐ。焚き火跡が、全て、一斉に、燃え上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "move", target: "sm-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人島の漂着ログ",
          text: "「ようこそ。やっと、交代だ」\n三十日後、救助隊が、浜辺で、ひとりの人影を、見つける。名前を尋ねると、あなたの名を、名乗る。",
        },
      ],
    })),
  ],
};
