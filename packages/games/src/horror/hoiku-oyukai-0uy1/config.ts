import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃園になる幼稚園の遊戯室」の演出データ。
 * interact 連鎖、zone 発火、人影 enji / enji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoiku-oyukai-0uy1",
  title: "廃園になる幼稚園の遊戯室",
  intro: [
    "廃園前日の幼稚園。",
    "遠くで、童謡の、メロディ。",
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
        { type: "subtitle", text: "廃園前日の幼稚園。園児の作品を、片付ける。", duration: 5 },
        { type: "objective", text: "絵の掲示を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "e-keiji", label: "絵の掲示を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "e-keiji" }, volume: 0.6 },
        { type: "subtitle", text: "絵の顔が、全て、あなたに、似ている。題は「おとなのひと」。年は、昨日。", duration: 5 },
        { type: "objective", text: "積み木の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsumiki", label: "積み木の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsumiki" }, volume: 0.6 },
        { type: "subtitle", text: "積み木が、積み上がって、あなたの身長に、なる。いびつな人の形。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "piano4", label: "ピアノを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano4" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノが、童謡を、途中まで、弾く。最後の音を、弾かず、待つ。", duration: 5 },
        { type: "objective", text: "下駄箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "getabako", label: "下駄箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "getabako" }, volume: 0.6 },
        { type: "subtitle", text: "下駄箱の一つに、あなたの靴。名前シールは、子どもの字。", duration: 5 },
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
        { type: "subtitle", text: "ピアノの鍵盤が、一つ、勝手に、鳴る。続いて、もう一つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "enji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "積み木の陰に、園児。背を向け、床に、クレヨンで、ずっと、同じ人の顔を、描いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "enji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "enji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "enji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての絵の顔が、同時に、壁から、剥がれ落ちる。無数の園児が、クレヨンを握り、一斉に、あなたに、群がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "enji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "enji2", visible: false },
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
        { type: "lights", group: "ho", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遊戯室の窓の外から、小さな足音が、大勢、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ho", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "enji2", visible: true },
        { type: "move", target: "enji2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "enji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃園になる幼稚園の遊戯室",
          text: "「せんせい、あそぼ」\n翌日の解体で、遊戯室の壁から、無数のクレヨン画が、出てきた。全てに、あなたの顔が、描かれていた。",
        },
      ],
    })),
  ],
};
