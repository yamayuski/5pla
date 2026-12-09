import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の入院室」の演出データ。
 * カルテ chart / ケージ cage-a〜c の interact 連鎖、zone 発火の診察ライト、人影 patient / vet、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "juui-nyuin-9fex",
  title: "動物病院の入院室",
  intro: [
    "夜間当直の動物病院。入院室。",
    "消毒液の匂いと、かすかな、獣の匂い。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.07, 0.08, 0.08], density: 0.01 },
  ambient: { intensity: 0.3, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間当直の動物病院。入院室の、見回りの時間。三頭、入院している。", duration: 5 },
        { type: "objective", text: "カルテを確認する" },
      ],
    },
    {
      id: "c0",
      when: { type: "interact", target: "chart", label: "カルテを確認する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chart" }, volume: 0.5 },
        { type: "subtitle", text: "三頭。名前の欄は、空白。診断の欄に、「飼い主　不明」。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "cage-a", label: "ケージを見る", maxDistance: 3 },
      requires: ["c0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cage-a" }, volume: 0.5 },
        { type: "subtitle", text: "鳴かない。じっと、こちらを、見ている。呼吸の間隔が、あなたと、同じ。", duration: 5 },
        { type: "objective", text: "次のケージを見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "cage-b", label: "次のケージを見る", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cage-b" }, volume: 0.6 },
        { type: "subtitle", text: "息を止めてみた。ケージの中も、止まった。吐いた。三つ、同時に。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0.5, 0, 6], radius: 2.0 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.5 },
        { type: "subtitle", text: "診察台の上の、ライトが、ひとりでに、こちらを、向いた。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "patient", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のケージの前に、小さな、背の丸い影。ケージの、扉を、内側から、開けている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "patient", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "patient", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "cage-c", label: "最後のケージを見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "cage-c" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.2 },
        { type: "subtitle", text: "空だった。扉が、内側から、開いている。ケージの札には、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "v1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "vet", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "診察台の陰に、白衣の人影。ゴム手袋を、はめた手で、診察台を、叩いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "v1-gone",
      when: { type: "lookAway", target: "vet", minAngleDeg: 70 },
      requires: ["v1"],
      actions: [
        { type: "visible", target: "vet", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "juui", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ケージの扉が、全部、一斉に、開いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "juui", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "vet", visible: true },
        { type: "move", target: "vet", to: [1.5, 0, 3.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "vet", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vet" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vet" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の入院室",
          text: "「次の方、どうぞ」\n翌朝、入院室の三つのケージは、空だった。四つ目のケージの中に、あなたの当直の上着が、畳んで、置いてあった。",
        },
      ],
    })),
  ],
};
