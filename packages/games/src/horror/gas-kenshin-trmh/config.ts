import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガス検針の訪問」の演出データ。
 * interact 連鎖、zone 発火、人影 kenshin-kage / kenshin-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gas-kenshin-trmh",
  title: "ガス検針の訪問",
  intro: [
    "夜の団地。",
    "どこかのドアの向こうで、ガスの音。",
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
        { type: "subtitle", text: "夜の団地。検針に、回る。", duration: 5 },
        { type: "objective", text: "メーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meter1", label: "メーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meter1" }, volume: 0.6 },
        { type: "subtitle", text: "検針票の前回の数字が、空欄。今回の欄に、「三十二」。あなたの年齢。", duration: 5 },
        { type: "objective", text: "検針票を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenshinhyo", label: "検針票を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenshinhyo" }, volume: 0.6 },
        { type: "subtitle", text: "隣室のメーターは、一つ多い。一つ多い数字が、一つ、減って、戻らない。", duration: 5 },
        { type: "objective", text: "ポストを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "post1", label: "ポストを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "post1" }, volume: 0.6 },
        { type: "subtitle", text: "ポストに、あなた宛の請求書。「ご使用量　一名分」。", duration: 5 },
        { type: "objective", text: "非常ベルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijoubell", label: "非常ベルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hijoubell" }, volume: 0.6 },
        { type: "subtitle", text: "非常ベルのガラスが、内側から、割れている。ボタンに、人の指の跡。", duration: 5 },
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
        { type: "subtitle", text: "メーターの針が、勝手に、回り始める。使っている部屋は、ないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenshin-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥のドアの前、検針員の制服の人影。メーターを、覗き込んだまま、首だけが、こちらを、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenshin-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenshin-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenshin-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのドアの郵便受けが、同時に開く。無数の目が、廊下を、埋め尽くす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenshin-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenshin-kage2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外廊下の電灯が、一つずつ、消えていく。階段のドアが、閉まる。ガスの匂いが、濃くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenshin-kage2", visible: true },
        { type: "move", target: "kenshin-kage2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenshin-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenshin-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenshin-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガス検針の訪問",
          text: "「ご契約、ありがとう」\n翌朝、団地の検針表には、あなたの住所が、新しく、一件、増えていた。",
        },
      ],
    })),
  ],
};
