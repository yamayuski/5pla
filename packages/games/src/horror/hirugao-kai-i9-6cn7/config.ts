import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「干潟の潮干狩り」の演出データ。
 * interact 連鎖、zone 発火、人影 hk-hito / hk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hirugao-kai-i9-6cn7",
  title: "干潟の潮干狩り",
  intro: [
    "夜明け前の干潟。",
    "潮騒、砂を掻く音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜明け前の干潟。潮位標を、確かめる。", duration: 5 },
        { type: "objective", text: "熊手を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kumade", label: "熊手を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kumade" }, volume: 0.6 },
        { type: "subtitle", text: "バケツの貝が、全て、口を開けている。", duration: 5 },
        { type: "objective", text: "貝のバケツを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bucket", label: "貝のバケツを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "足元の砂に、小さな穴が、増える。穴から、泡。", duration: 5 },
        { type: "objective", text: "潮位標を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chii", label: "潮位標を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "chii" }, volume: 0.6 },
        { type: "subtitle", text: "熊手が、ひとりでに、砂を掻く。", duration: 5 },
        { type: "objective", text: "小屋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "goya", label: "小屋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "goya" }, volume: 0.6 },
        { type: "subtitle", text: "小屋の戸が、バタンと、閉まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "潮位標の目盛りが、満潮を示している。海は、遠い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "干潟の遠く、膝まで砂に浸かった人影。熊手を持つ手を、止めたまま、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "潮が、足元まで、一気に押し寄せ、人影が、砂を割って、泥だらけの腕で、掴みかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hk-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "来た道が、潮で、水没していく。浜の出口が、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "move", target: "hk-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "干潟の潮干狩り",
          text: "「みつけた」\n日の出後、干潟に、掘り返された穴が、一列。最後の穴の底に、あなたの靴が、揃えて、置かれている。",
        },
      ],
    })),
  ],
};
