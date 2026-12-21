import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洗車機のトンネル」の演出データ。
 * 操作盤 panel → brush → nozzle → foam の interact 連鎖、zone 発火の逆回転、人影 handprint / driver、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senshaki-tunnel-d4h8-m3uj",
  title: "洗車機のトンネル",
  intro: [
    "洗車トンネル。",
    "ブラシの回る音と、水の音。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.07, 0.09], density: 0.02 },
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
        { type: "subtitle", text: "洗車トンネル。車を降りようとしたが、ドアが開かない。ブラシが、動き出す。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "panel", label: "操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "panel" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤に、「洗車中　残り　三分」。三分経っても、数字は、二分、のまま。", duration: 5 },
        { type: "objective", text: "ブラシを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "brush", label: "ブラシを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "brush" }, volume: 0.6 },
        { type: "subtitle", text: "ブラシが、窓を、擦る。泡が、人の指の形に、集まって、窓の外に、手形が、並ぶ。", duration: 5 },
        { type: "objective", text: "ノズルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nozzle", label: "ノズルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nozzle" }, volume: 0.6 },
        { type: "subtitle", text: "ノズルから、水ではなく、ぬるい、赤茶色の、泡。排水口が、ごぼごぼ、鳴る。", duration: 5 },
        { type: "objective", text: "泡の壁を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "foam", label: "泡の壁を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "foam" }, volume: 0.6 },
        { type: "subtitle", text: "泡の壁の中で、人が、手を、振っている。「出して」。こちらからは、どうにもならない。", duration: 5 },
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
        { type: "subtitle", text: "全部のブラシが、逆回転を、始めた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "handprint", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "泡の中に、白い人影。窓に、手を、押しつけている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "handprint", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "handprint", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "泡の向こうから、運転席の影が、泡を、かき分けて、出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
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
        { type: "lights", group: "wash", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水の音が、急に、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wash", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "driver", visible: true },
        { type: "move", target: "driver", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洗車機のトンネル",
          text: "「洗車が完了しました。ありがとうございました」\n翌朝、洗車場の排水口から、車に乗っていなかったはずの、人の指輪が見つかった。その車のナンバーは、あなたのものだった。",
        },
      ],
    })),
  ],
};
