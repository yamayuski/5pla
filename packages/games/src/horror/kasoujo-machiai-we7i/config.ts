import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「火葬場の待合室」の演出データ。
 * 順番札 junban → ihaidai → chaki → rozen の interact 連鎖、zone 発火の消灯、人影 ireisha / ireisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasoujo-machiai-we7i",
  title: "火葬場の待合室",
  intro: [
    "古い火葬場の待合室。",
    "遠くで、風の抜ける音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.035 },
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
        { type: "subtitle", text: "古い火葬場の待合室。翌朝の準備を、する。", duration: 5 },
        { type: "objective", text: "順番札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "junban", label: "順番札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junban" }, volume: 0.6 },
        { type: "subtitle", text: "順番札が、一枚ずつ、剥がれて落ちる。最後の一枚の、名前が、あなた。", duration: 5 },
        { type: "objective", text: "位牌の台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ihaidai", label: "位牌の台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ihaidai" }, volume: 0.6 },
        { type: "subtitle", text: "位牌の置台に、新しい白木の位牌。戒名は空欄。ただし、俗名の欄は、あなた。", duration: 5 },
        { type: "objective", text: "茶器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chaki", label: "茶器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chaki" }, volume: 0.6 },
        { type: "subtitle", text: "湯呑みが、人数分。湯気の立つ一つだけ、あなたの席の前。茶の表面に、顔が映る。", duration: 5 },
        { type: "objective", text: "炉前の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rozen", label: "炉前の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "rozen" }, volume: 0.6 },
        { type: "subtitle", text: "炉前の扉の奥で、重い、扉の開く音。熱風が、隙間から、足元を、這う。", duration: 5 },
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
        { type: "subtitle", text: "待合室の灯りが、一つずつ、落ちていく。読経のような声が、遠くから、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ireisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合室の隅の長椅子に、喪服の人影。うつむいたまま、あなたの順番札を、手の中で、回している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ireisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ireisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ireisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "炉前の扉が、重く、開き、白い煙の中から、喪服の列が、一人ずつ、歩み出る。先頭の人の、顔は、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ireisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ireisha2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "炉前の扉が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ireisha2", visible: true },
        { type: "move", target: "ireisha2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ireisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ireisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ireisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "火葬場の待合室",
          text: "「お骨上げの、お時間です」\n翌朝、火葬場の記録に、一件、足されていた。お名前、あなた。ご参列者、なし。お骨上げ、済。",
        },
      ],
    })),
  ],
};
