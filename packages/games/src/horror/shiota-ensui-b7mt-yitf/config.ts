import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「塩田の鹹水番」の演出データ。
 * interact 連鎖、zone 発火、人影 shiota-hito / shiota-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiota-ensui-b7mt-yitf",
  title: "塩田の鹹水番",
  intro: [
    "夜の塩田。",
    "潮騒と、足音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の塩田。鹹水を、汲み上げる。", duration: 5 },
        { type: "objective", text: "鹹水桶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kansui", label: "鹹水桶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kansui" }, volume: 0.6 },
        { type: "subtitle", text: "鹹水桶の水面に、顔。自分の顔より、一拍、遅れて、笑う。", duration: 5 },
        { type: "objective", text: "塩の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shio", label: "塩の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "shio" }, volume: 0.6 },
        { type: "subtitle", text: "塩の山に、足跡。山の中心から、あなたの方へ。ついたばかり。", duration: 5 },
        { type: "objective", text: "竹の枝条架を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "edajou", label: "竹の枝条架を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "edajou" }, volume: 0.6 },
        { type: "subtitle", text: "枝条架の竹に、白い手形。塩が、人の指の形に、固まっている。", duration: 5 },
        { type: "objective", text: "釜を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kama", label: "釜を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "釜の火が、ひとりでに、強くなる。底に、白い、人影。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ざり、ざり、と、塩を踏む足音。波の音の、合間に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shiota-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "塩の山の陰、全身が白い人影。立っているだけで、足元の塩が、盛り上がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shiota-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shiota-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shiota-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "塩が、足元から、噴き上がる。白い人影が、あなたの口に、塩を、詰め込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shiota-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shiota-hito2", visible: false },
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
        { type: "lights", group: "st", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "塩田の道が、満ち潮のように、白い結晶で、閉ざされる。釜屋の戸が、塩で、固まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shiota-hito2", visible: true },
        { type: "move", target: "shiota-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shiota-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiota-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiota-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "塩田の鹹水番",
          text: "「からい、からい」\n翌朝、塩田の白い道に、あなたの足跡が、点々と、釜屋から、海へ向かって、続いていた。足跡は、途中から、塩の像に、なっていた。",
        },
      ],
    })),
  ],
};
