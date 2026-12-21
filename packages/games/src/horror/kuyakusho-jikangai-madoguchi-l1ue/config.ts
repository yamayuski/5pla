import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「区役所の時間外窓口」の演出データ。
 * interact 連鎖、zone 発火、人影 kuyaku-hito / kuyaku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kuyakusho-jikangai-madoguchi-l1ue",
  title: "区役所の時間外窓口",
  intro: [
    "夜の区役所。",
    "呼出音。",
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
        { type: "subtitle", text: "夜間の区役所。当直を、する。", duration: 5 },
        { type: "objective", text: "番号札機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bangou", label: "番号札機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bangou" }, volume: 0.6 },
        { type: "subtitle", text: "番号札が、また出た。「〇〇一」。さっきも、同じ番号。裏に、「あなたの番」。", duration: 5 },
        { type: "objective", text: "受付を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uketsuke", label: "受付を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "受付の判子が、赤く濡れている。書類に、押された覚えのない、あなたの名前。", duration: 5 },
        { type: "objective", text: "書類棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shorui", label: "書類棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shorui" }, volume: 0.6 },
        { type: "subtitle", text: "書類棚の引き出しが、少し、開く。中から、住民票。氏名欄が、空白。", duration: 5 },
        { type: "objective", text: "呼出表示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hyouji", label: "呼出表示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "呼出表示の数字が、止まらない。桁が、増えていく。", duration: 5 },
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
        { type: "subtitle", text: "呼出音。ぴんぽん。表示が、点いた。窓口に、誰も、いない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kuyaku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合椅子の列に、背広の人影。順番を、待つように、うつむいて、座っている。全員、同じ姿勢。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kuyaku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kuyaku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kuyaku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "呼出音が、鳴り響く。待合の全員が、立ち上がり、あなたの窓口へ、殺到する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kuyaku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kuyaku-hito2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "自動ドアが、閉まる。待合椅子の人影が、一人ずつ、立ち上がる。呼び出し音が、止まらない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kuyaku-hito2", visible: true },
        { type: "move", target: "kuyaku-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kuyaku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuyaku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuyaku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "区役所の時間外窓口",
          text: "「お待たせ、しました」\n翌朝、窓口の記録には、住民票の交付、一件。氏名の欄は、あなたの名前。住所は、空白だった。",
        },
      ],
    })),
  ],
};
