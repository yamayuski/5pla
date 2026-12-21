import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山小屋の消灯後」の演出データ。
 * interact 連鎖、zone 発火、人影 oyama-kage / oyama-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuriyasai-oyama-hut-y90g",
  title: "山小屋の消灯後",
  intro: [
    "吹雪の避難小屋。",
    "風の音。",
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
        { type: "subtitle", text: "冬山の避難小屋。消灯後、眠れずにいる。", duration: 5 },
        { type: "objective", text: "寝袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nebukuro", label: "寝袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nebukuro" }, volume: 0.6 },
        { type: "subtitle", text: "寝袋の数は、五つ。床の凹みは、六つ。六つ目だけ、雪が、融けている。", duration: 5 },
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
        { type: "sound", sound: "buzz", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、小さくなる。誰かが、背を向けて、火を、遮っている。", duration: 5 },
        { type: "objective", text: "登山届を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "todoke", label: "登山届を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "todoke" }, volume: 0.6 },
        { type: "subtitle", text: "登山届の人数が、六名に、書き換わっている。筆跡が、全部、同じ。", duration: 5 },
        { type: "objective", text: "ザックを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "zakku", label: "ザックを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zakku" }, volume: 0.6 },
        { type: "subtitle", text: "ザックのひとつが、ひとりでに、開く。中身は、空。凍った、髪の毛。", duration: 5 },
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
        { type: "subtitle", text: "寝息を、数える。一、二、三、四、五。そして、六つ目が、あなたの耳元で。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oyama-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "寝袋の列の端、六つ目の寝袋が、ゆっくり、起き上がっている。顔の位置が、真っ黒。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oyama-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oyama-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oyama-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の寝袋が、全員、一斉に、起き上がる。全員、あなたの方を向き、顔が、真っ白な雪で、埋まっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oyama-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oyama-kage2", visible: false },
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
        { type: "lights", group: "oy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "吹雪で、小屋の戸が、凍る。寝袋の人影が、一つ、また、一つ、こちらを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "oy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oyama-kage2", visible: true },
        { type: "move", target: "oyama-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oyama-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyama-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyama-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山小屋の消灯後",
          text: "「あったかい、ね」\n翌朝、救助隊は、寝袋を、五つ数えた。六つ目の寝袋には、あなたの手袋だけが、残っていた。",
        },
      ],
    })),
  ],
};
