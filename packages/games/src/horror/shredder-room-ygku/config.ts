import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「シュレッダー室」の演出データ。
 * シュレッダー shred / 書類箱 box の interact 連鎖、人影 clerk / standing、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shredder-room-ygku",
  title: "シュレッダー室",
  intro: [
    "総務のシュレッダー室。残業後、一人で書類を裁断する。",
    "箱はひとつ。枚数は、数えなくていい。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 7] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "総務に頼まれた、残業後の書類の裁断。箱はひとつだけ。", duration: 5 },
        { type: "objective", text: "書類を裁断する" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shred", label: "書類を裁断する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shred" }, volume: 0.8 },
        { type: "subtitle", text: "刻まれた紙片が、受け皿の中でひとりでに並んでいく。", duration: 5 },
        { type: "objective", text: "書類箱を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "box",
      when: { type: "interact", target: "box", label: "書類箱を開ける", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "box" }, volume: 0.6 },
        { type: "subtitle", text: "箱の中は、あなたの履歴書の束。全部、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shred", label: "もう一枚裁断する", maxDistance: 3 },
      requires: ["box"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shred" }, volume: 0.9 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "紙片の文字は、「採用　不可」。机の上の履歴書が、一枚減っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書棚の陰に、同僚らしき人影。紙片をつまんで、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
        { type: "sound", sound: "rattle", at: { node: "shred" }, volume: 0.6 },
        { type: "subtitle", text: "裁断機が、誰も触れていないのに回り出した。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "room", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "裁断機の音が、止んだ。紙を食べる音だけが、続いている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "standing", visible: true },
        { type: "move", target: "standing", to: [0, 0, 4.5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "standing", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "シュレッダー室",
          text: "「ここで見たことは、他言無用です」\n翌朝、受け皿の紙片は、一枚の紙にきれいに復元されていた。\n履歴書の写真だけが、顔のない真っ白な紙だった。",
        },
      ],
    })),
  ],
};
