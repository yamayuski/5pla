import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「麹室の温度番」の演出データ。
 * interact 連鎖、zone 発火、人影 koji-toji / koji-toji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koji-muro-tousa-731v",
  title: "麹室の温度番",
  intro: [
    "夜の麹室。",
    "熱気が、肌に、絡みつく。",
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
        { type: "subtitle", text: "夜の酒蔵。麹室の温度を、見守る。", duration: 5 },
        { type: "objective", text: "蒸米の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mushimai", label: "蒸米の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mushimai" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、三十六度から、三十七度。人の平熱を、ひとつ超えて、まだ上がる。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "麹蓋の麹が、人の手の形に、盛り上がっている。", duration: 5 },
        { type: "objective", text: "麹蓋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kojibuta", label: "麹蓋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kojibuta" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の最後の行。「米が、こちらを、見る前に出ること」。", duration: 5 },
        { type: "objective", text: "杜氏の日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toji", label: "杜氏の日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "toji" }, volume: 0.6 },
        { type: "subtitle", text: "室の壁が、湿っている。呼吸と同じ間隔で、じわ、と、汗をかく。", duration: 5 },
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
        { type: "subtitle", text: "蒸米の山に手を入れた。内側から、何かが、握り返してきた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "koji-toji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "麹蓋の列の奥、白い麹をかぶった人影が、蒸米に、顔を、埋めている。肩が、上下している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "koji-toji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "koji-toji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "koji-toji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "麹の山が崩れ、白い菌糸に覆われた腕が、床いっぱいに、這い寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "koji-toji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "koji-toji2", visible: false },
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
        { type: "lights", group: "kj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "麹室の戸が、湿気で、ぴたりと、閉まる。蒸米の山が、ゆっくり、立ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "koji-toji2", visible: true },
        { type: "move", target: "koji-toji2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "koji-toji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koji-toji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koji-toji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "麹室の温度番",
          text: "「よく、育った」\n翌朝、麹室の蒸米は、きれいに、麹に変わっていた。一人分の、衣服を、残して。",
        },
      ],
    })),
  ],
};
