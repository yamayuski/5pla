import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「釣り堀の管理小屋」の演出データ。
 * 釣果記録 chouka → biku → mado15 → lantern の interact 連鎖、zone 発火の波、人影 tsuribito / tsuribito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribashi-tsuribori-gc3u",
  title: "釣り堀の管理小屋",
  intro: [
    "閉店後の釣り堀。",
    "遠くで、水の跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.035 },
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
        { type: "subtitle", text: "閉店後の釣り堀。釣果の記録を、付ける。", duration: 5 },
        { type: "objective", text: "釣果記録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chouka", label: "釣果記録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chouka" }, volume: 0.6 },
        { type: "subtitle", text: "記録の釣果欄。「鯉　三、鮒　五、人　一」。「人」の重さは、あなたの体重。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠の中の水に、手の形の、泡。引き上げた網には、あなたの、靴が、片方。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado15", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mado15" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の水面に、並ぶ、人の形の、魚影。全員が、小屋に、顔を向けている。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの炎が、水の底のように、青く揺れる。糸が、ぴんと、張る音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "釣り堀の水面が、一斉に、波立つ。小屋の床が、ぐらりと、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuribito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の桟橋に、釣り人。竿を垂らしたまま、ずっと、動かない。糸の先は、水面ではなく、小屋の窓に、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuribito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuribito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuribito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外の水面から、びしょ濡れの釣り人が、這い上がる。竿の先の針は、あなたの、背中に、掛かる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuribito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuribito2", visible: false },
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
        { type: "lights", group: "tt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓の外の水音が、あなたの背中の方に、まわる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuribito2", visible: true },
        { type: "move", target: "tsuribito2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuribito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuribito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuribito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "釣り堀の管理小屋",
          text: "「釣れた、釣れた」\n翌朝、釣り堀の釣果記録に、「人　二」と記されていた。魚籠の中には、あなたの時計が、沈んでいた。",
        },
      ],
    })),
  ],
};
