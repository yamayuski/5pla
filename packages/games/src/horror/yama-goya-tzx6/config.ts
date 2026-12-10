import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難小屋の入山記録」の演出データ。
 * ノート note → stove → bunk → frost の interact 連鎖、zone 発火の消火、人影 climber / snow、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yama-goya-tzx6",
  title: "避難小屋の入山記録",
  intro: [
    "吹雪の山小屋。",
    "風が、壁板を、軋ませる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.09, 0.11], density: 0.04 },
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
        { type: "subtitle", text: "吹雪の避難小屋。ノートに、今夜の名前を、書く。", duration: 5 },
        { type: "objective", text: "ノートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "note", label: "ノートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "note" }, volume: 0.6 },
        { type: "subtitle", text: "ノートの今夜の欄に、すでに、あなたの名前。筆跡は、凍えて、震えている。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "薪ストーブの灰が、冷たい。なのに、薪の燃えさしが、人の指の形。", duration: 5 },
        { type: "objective", text: "寝床を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bunk", label: "寝床を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bunk" }, volume: 0.6 },
        { type: "subtitle", text: "寝床の寝袋が、人型に、膨らんでいる。中から、歯の鳴る音。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "frost", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "frost" }, volume: 0.6 },
        { type: "subtitle", text: "凍った窓の外から、無数の手形。内側にも、同じ位置に、手形。", duration: 5 },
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
        { type: "subtitle", text: "ランプの火が、細く、縮む。ストーブが、ひとりでに、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "climber", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "寝床の上で、登山者が、座っている。霜に覆われた背中。呼吸の白い息が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "climber", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "climber", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "snow", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "扉の隙間から、雪まみれの人影。足跡は、小屋の中からも、外へ、続いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "snow", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "snow", visible: false },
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
        { type: "lights", group: "hut", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "吹雪が、小屋の壁を、叩き始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "snow", visible: true },
        { type: "move", target: "snow", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "snow", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snow" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snow" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難小屋の入山記録",
          text: "「遭難者　発見」\n春、雪解けの小屋で、ノートが見つかった。最後の頁に、あなたの名前と、「寒い、扉を、開けて」の筆跡が、一晩分、続いていた。",
        },
      ],
    })),
  ],
};
