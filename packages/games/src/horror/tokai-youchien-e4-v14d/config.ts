import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃園した幼稚園の遊戯室」の演出データ。
 * interact 連鎖、zone 発火、人影 ty-hito / ty-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tokai-youchien-e4-v14d",
  title: "廃園した幼稚園の遊戯室",
  intro: [
    "廃園の夜。",
    "ピアノ、遠い笑い声。",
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
        { type: "subtitle", text: "廃園前の最後の片づけ。遊戯室の積み木を数える。", duration: 5 },
        { type: "objective", text: "積み木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsumiki", label: "積み木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "tsumiki" }, volume: 0.6 },
        { type: "subtitle", text: "滑り台の上から、小さな足音。降りて、こない。", duration: 5 },
        { type: "objective", text: "滑り台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suberidai", label: "滑り台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "suberidai" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノの蓋が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "piano", label: "ピアノを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "出席表の最後。「全員　出席」。名前は、一つ、増えた。", duration: 5 },
        { type: "objective", text: "出席表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shusseki", label: "出席表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "積み木が、崩れる。崩れ方が、人の形。", duration: 5 },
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
        { type: "subtitle", text: "積み木が、昨日より、高く積まれている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ty-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ピアノの前。小さな人影が、椅子に座り、鍵盤を、背中で、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ty-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ty-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ty-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノが爆音で鳴り、小さな人影が、椅子から飛びつく。笑う口が、顔いっぱいに広がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ty-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ty-hito2", visible: false },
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
        { type: "lights", group: "ty", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の戸が、閉まる。ピアノの音が、止み、小さな笑い声が、囲んでくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ty-hito2", visible: true },
        { type: "move", target: "ty-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ty-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ty-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ty-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃園した幼稚園の遊戯室",
          text: "「さようなら、また、あした」\n翌朝、解体業者が、遊戯室の積み木の山の中から、大人の靴を、見つける。出席表は、全員に、丸が、ついている。",
        },
      ],
    })),
  ],
};
