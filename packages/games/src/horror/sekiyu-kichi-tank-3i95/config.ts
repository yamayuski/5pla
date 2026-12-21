import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石油備蓄基地のタンク監視」の演出データ。
 * interact 連鎖、zone 発火、人影 kanshi / kanshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekiyu-kichi-tank-3i95",
  title: "石油備蓄基地のタンク監視",
  intro: [
    "石油備蓄基地の監視室。",
    "遠くで、パイプの、低い振動。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の石油備蓄基地。タンクを、監視する。", duration: 5 },
        { type: "objective", text: "モニター壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor2", label: "モニター壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor2" }, volume: 0.6 },
        { type: "subtitle", text: "十三基目のタンクは、設計図に、ない。画面に、灯りが一つ、点っている。", duration: 5 },
        { type: "objective", text: "液面計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ekimen", label: "液面計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ekimen" }, volume: 0.6 },
        { type: "subtitle", text: "液面計が、十三基目だけ、増え続ける。液体ではない、何かが、満ちる。", duration: 5 },
        { type: "objective", text: "巡回日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "junkai2", label: "巡回日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai2" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の前任者の署名。「見に行くな」。筆跡が、次第に、乱れていく。", duration: 5 },
        { type: "objective", text: "非常停止を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "teishi", label: "非常停止を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "teishi" }, volume: 0.6 },
        { type: "subtitle", text: "非常停止を押す。止まるのは、音だけ。タンクの、鼓動は、続く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "モニターの映像が、乱れる。十三基目の影が、大きくなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "モニターの前に、監視員の背中。画面の十三基目に、顔を近づけ、ずっと、何かを、囁いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "モニターの全画面が、同時に、顔のアップで、埋まる。スピーカーから、割れた叫び声。振り向く、監視員。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanshi2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "十三基目のタンクが、画面の中で、ゆっくり、こちらを向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanshi2", visible: true },
        { type: "move", target: "kanshi2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石油備蓄基地のタンク監視",
          text: "「みつけた」\n翌朝、基地のタンクは十二基のままだった。ただ、監視室の日誌に、新しい記入。「十三基目、あなたが、管理」。",
        },
      ],
    })),
  ],
};
