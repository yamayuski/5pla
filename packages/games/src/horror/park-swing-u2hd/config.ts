import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ブランコ」の演出データ。
 * ブランコ swing-a / swing-b（フック swingGo / swingStop / swingB）、防犯灯 group p1 / p2、滑り台の下の kid、
 * 出口の門 park-gate、ブランコ b の座面に座る swing-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "park-swing-u2hd",
  title: "ブランコ",
  intro: [
    "残業帰りの近道に、住宅街の小さな公園を抜ける。時刻はもう零時近い。",
    "「夕方五時まで」の看板。誰もいない遊具が、街灯の下で静かに並んでいる。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.4, 12] },
  fog: { color: [0.02, 0.025, 0.03], density: 0.02 },
  ambient: { intensity: 0.07, color: [0.7, 0.8, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 14, color: [1, 0.97, 0.9] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: [-3, 3, 4], volume: 0.25 },
        { type: "subtitle", text: "虫の声と街灯のうなり。出口の門は、北の端だ。", duration: 5 },
        { type: "objective", text: "公園を抜けて北の門から帰る" },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "swing-start",
      when: { type: "time", at: 40 },
      actions: [
        { type: "custom", name: "swingGo" },
        { type: "subtitle", text: "風は無いのに、左のブランコが、ひとりで揺れ始めた。鎖が、きい、きい、と鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "swing-seen",
      when: { type: "look", target: "swing-a", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["swing-start"],
      actions: [{ type: "heartbeat", bpm: 80 }],
    },
    {
      id: "swing-stop",
      when: { type: "lookAway", target: "swing-a", minAngleDeg: 70 },
      requires: ["swing-seen"],
      actions: [
        { type: "custom", name: "swingStop" },
        { type: "custom", name: "swingB" },
        { type: "subtitle", text: "目を離した途端、揺れが止まった。今度は、右のブランコが、静かに揺れている。", duration: 5 },
      ],
    },
    {
      id: "chime",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "chime", at: [-3, 3, 4], volume: 0.9 },
        { type: "sound", sound: "chime", at: [3, 3, 14], volume: 0.7 },
        { type: "subtitle", text: "夕方五時のチャイムが、街灯のスピーカーから、ひとりでに流れ出した。零時近いのに。", duration: 6 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "p1-out",
      when: { type: "time", at: 135 },
      actions: [
        { type: "lights", group: "p1", on: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "背後の街灯が消え、耳元で、子どもの笑い声がした。", duration: 5 },
        { type: "drone", level: 0.2 },
      ],
    },
    {
      id: "kid-show",
      when: { type: "time", at: 170 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "滑り台の下に、小さな子が立っている。こちらを向いて、じっと動かない。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "kid-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["kid-show"],
      actions: [{ type: "visible", target: "kid", visible: false }, { type: "sound", sound: "giggle", at: "behind", volume: 0.6 }],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "gate-shut",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "park-gate", state: "slam" },
        { type: "door", door: "park-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 24], volume: 1 },
        { type: "lights", group: "p2", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "北の門が閉まり、最後の街灯も消えた。ライトの先、右のブランコに、誰かが座って揺れている。", duration: 6 },
        { type: "visible", target: "swing-fig", visible: true },
      ],
    },
    {
      id: "fig-turn",
      when: { type: "after", trigger: "gate-shut", delay: 8 },
      actions: [
        { type: "sound", sound: "breath", at: { node: "swing-fig" }, volume: 0.9 },
        { type: "sound", sound: "creak", at: { node: "swing-b" }, volume: 0.9 },
        { type: "face", target: "swing-fig" },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "きい、きい。ブランコの音が止まり、座っていた人が、ゆっくりとこちらを向いた。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "swing-fig", maxAngleDeg: 22, maxDistance: 16 },
      requires: ["fig-turn"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "swing-fig" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "swing-fig", visible: true }, { type: "jumpscare", figure: "swing-fig" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ブランコ",
          text: "翌朝、公園で遊んでいた子どもたちは、右のブランコだけ、誰も乗せてくれないと言った。\n鎖には、朝露とは違う、冷たい水がしたたっていた。",
        },
      ],
    })),
  ],
};
