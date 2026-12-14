import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製茶工場の揉み機」の演出データ。
 * interact 連鎖、zone 発火、人影 seicha-hito / seicha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seicha-koujou-momi-j5qe-57sx",
  title: "製茶工場の揉み機",
  intro: [
    "夜の製茶工場。",
    "機械の唸り。",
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
        { type: "subtitle", text: "夜の製茶工場。荒茶を、仕上げる。", duration: 5 },
        { type: "objective", text: "揉み機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "momiki", label: "揉み機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "momiki" }, volume: 0.6 },
        { type: "subtitle", text: "揉み機の出口に、細く、白い、指の骨。茶葉の香りに、鉄の臭いが混じる。", duration: 5 },
        { type: "objective", text: "茶葉の籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kago", label: "茶葉の籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "茶葉の籠の中から、ひそひそ声。葉の擦れる音に、言葉の抑揚。", duration: 5 },
        { type: "objective", text: "蒸し釜を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mushi", label: "蒸し釜を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mushi" }, volume: 0.6 },
        { type: "subtitle", text: "蒸し釜の蓋の裏に、手形。内側から、押された跡。", duration: 5 },
        { type: "objective", text: "検品台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kenpin", label: "検品台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kenpin" }, volume: 0.6 },
        { type: "subtitle", text: "検品台の等級表が、すべて、あなたの名前。「特上」", duration: 5 },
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
        { type: "subtitle", text: "揉み機の回転が、わずかに、乱れた。中で、何かが、引っかかっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seicha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蒸し釜の湯気の中、前掛けの人影。両手で、茶葉を、揉み続けている。手が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seicha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seicha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seicha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部の機械が、悲鳴のような音で、回る。湯気から、人影が、目の前に、溢れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seicha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seicha-hito2", visible: false },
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
        { type: "lights", group: "sc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工場の入口が、湯気で白く、閉ざされる。コンベアが、あなたの足元に向けて、動き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seicha-hito2", visible: true },
        { type: "move", target: "seicha-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seicha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seicha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seicha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製茶工場の揉み機",
          text: "「いいお茶に、なるよ」\n翌朝、出荷された新茶の缶の底から、あなたの腕時計が、揉まれた、茶葉に、まみれて、出てきた。",
        },
      ],
    })),
  ],
};
