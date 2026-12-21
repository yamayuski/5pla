import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石材店の彫り場」の演出データ。
 * 石碑 seki → horidai → chumon → ishiko の interact 連鎖、zone 発火の石粉、人影 ishiya / sekizo、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekizai-kojo-251v",
  title: "石材店の彫り場",
  intro: [
    "閉店後の石材店。",
    "石を削る、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.045, 0.045, 0.04], density: 0.025 },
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
        { type: "subtitle", text: "閉店後の石材店。納品前の石碑を、確認する。", duration: 5 },
        { type: "objective", text: "石碑を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seki", label: "石碑を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "seki" }, volume: 0.6 },
        { type: "subtitle", text: "石碑の名前が、あなたの名前。彫り跡は、今朝の、日付で、新しい。", duration: 5 },
        { type: "objective", text: "彫刻台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "horidai", label: "彫刻台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "horidai" }, volume: 0.6 },
        { type: "subtitle", text: "彫刻台のノミが、勝手に、動く。石に、あなたの命日を、刻んでいる。", duration: 5 },
        { type: "objective", text: "注文表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chumon", label: "注文表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chumon" }, volume: 0.6 },
        { type: "subtitle", text: "注文表の依頼人欄。あなたの名前。納品先は、あなたの家の、墓地。", duration: 5 },
        { type: "objective", text: "石粉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ishiko", label: "石粉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ishiko" }, volume: 0.6 },
        { type: "subtitle", text: "石粉の箱の底に、ひとの形の、くぼみ。あなたの体格と、ちょうど、同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ノミを打つ音が、四方から、鳴る。石粉が、舞い、灯りが、にじむ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ishiya", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "彫刻台の傍らに、石工の影。ノミを、振り上げたまま、動かない。石の粉をかぶって、白い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ishiya", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ishiya", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sekizo", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石碑の列の奥から、灰色の人影。石の肌で、ぎこちなく、重い足取りで近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sekizo", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sekizo", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "石を削る音が、すぐ、後ろで、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sekizo", visible: true },
        { type: "move", target: "sekizo", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sekizo", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sekizo" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sekizo" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石材店の彫り場",
          text: "「ご納品完了」\n翌朝、あなたの家の墓地に、真新しい石碑が、建っていた。彫られたのは、あなたの名前。彫り跡は、まだ、粉を吹いていた。",
        },
      ],
    })),
  ],
};
