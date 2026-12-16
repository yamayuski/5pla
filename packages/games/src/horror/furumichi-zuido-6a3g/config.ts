import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旧道の隧道」の演出データ。
 * interact 連鎖、zone 発火、人影 zd-hito / zd-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "furumichi-zuido-6a3g",
  title: "旧道の隧道",
  intro: [
    "旧道の入口。",
    "ツルハシの、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "ドライブの途中、旧道の隧道に、歩いて入る。", duration: 5 },
        { type: "objective", text: "壁の掘り跡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "horiato", label: "壁の掘り跡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "horiato" }, volume: 0.6 },
        { type: "subtitle", text: "標識の文字が、読み替わる。「生き埋め　注意」", duration: 5 },
        { type: "objective", text: "古い標識を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hyoshiki", label: "古い標識を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hyoshiki" }, volume: 0.6 },
        { type: "subtitle", text: "落石の隙間から、手袋が、はみ出している。", duration: 5 },
        { type: "objective", text: "落石を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rakuseki", label: "落石を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "rakuseki" }, volume: 0.6 },
        { type: "subtitle", text: "作業灯が、ひとりでに、点く。足音が、こちらへ。", duration: 5 },
        { type: "objective", text: "作業灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sagyoto", label: "作業灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sagyoto" }, volume: 0.6 },
        { type: "subtitle", text: "壁の掘り跡に、あなたの、手形。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "掘り跡は、新しい。ツルハシの音が、遠くで、続いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zd-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隧道の奥、ヘルメットの人影。ツルハシを、壁に、打ち続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zd-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zd-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zd-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ヘルメットの影が、ツルハシを引きずり、走ってくる。顔は、岩の色。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zd-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zd-hito2", visible: false },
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
        { type: "lights", group: "zd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の光が、消える。背後で、轟音。来た道が、崩れて、塞がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zd-hito2", visible: true },
        { type: "move", target: "zd-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zd-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zd-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zd-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旧道の隧道",
          text: "「掘り進め」\n数十年後、隧道の奥から、白骨と、ヘルメット。ツルハシは、まだ、壁に刺さっている。",
        },
      ],
    })),
  ],
};
