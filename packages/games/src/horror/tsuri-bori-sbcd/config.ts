import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜釣りの堤防」の演出データ。
 * interact 連鎖、zone 発火、人影 tsuribito / tsuribito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuri-bori-sbcd",
  title: "夜釣りの堤防",
  intro: [
    "夜の堤防の釣り座。",
    "遠くで、波の砕ける音。",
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
        { type: "subtitle", text: "夜の堤防。夜釣りを、始める。", duration: 5 },
        { type: "objective", text: "クーラーボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cooler", label: "クーラーボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーボックスの魚の口から、腕時計。止まった時刻は、全て、今夜。", duration: 5 },
        { type: "objective", text: "竿受けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saoke", label: "竿受けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "saoke" }, volume: 0.6 },
        { type: "subtitle", text: "竿が、強く、しなる。引き上げた先に、ずぶ濡れの、手袋だけ。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの光が、水面に、人の顔を、作る。何人も。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠に、あなたの名前の、釣り針。かかっているのは、あなたの、靴。", duration: 5 },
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
        { type: "subtitle", text: "波が、突然、止まる。竿の先の鈴が、勝手に、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuribito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "堤防の先端に、釣り人。竿を、ずっと、水面ではなく、あなたの方に、向けている。", duration: 4 },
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
        { type: "subtitle", text: "堤防の水面が、一斉に、泡立つ。ずぶ濡れの釣り人が、無数、水から、這い上がってくる。", duration: 5 },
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
        { type: "lights", group: "tb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水面から、リールを巻く音が、近づいてくる。ひとりでに、あなたの足元へ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuribito2", visible: true },
        { type: "move", target: "tsuribito2", to: [0.0, 0.0, 5.4], duration: 6 },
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
          title: "夜釣りの堤防",
          text: "「大物、かかった」\n翌朝、堤防の釣り座に、竿が一本残されていた。針に、かかっていたのは、あなたの、腕時計だった。",
        },
      ],
    })),
  ],
};
