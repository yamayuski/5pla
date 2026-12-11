import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「結婚式場の新婦控室」の演出データ。
 * interact 連鎖、zone 発火、人影 shinpu / shinpu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kekkon-hikaeshitsu-54qx",
  title: "結婚式場の新婦控室",
  intro: [
    "結婚式場の無人の控室。",
    "遠くで、オルガンの低音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "結婚式場の控室。ドレスを、確認する。", duration: 5 },
        { type: "objective", text: "大鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ookagami", label: "大鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ookagami" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映る花嫁が、二人。振り返ると、部屋には、あなた一人。", duration: 5 },
        { type: "objective", text: "ドレスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dress", label: "ドレスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "dress" }, volume: 0.6 },
        { type: "subtitle", text: "ドレスの裾が、濡れている。床は、乾いているのに。", duration: 5 },
        { type: "objective", text: "招待状を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoutai", label: "招待状を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shoutai" }, volume: 0.6 },
        { type: "subtitle", text: "招待状の新郎の名前が、墨で塗り潰されている。上から、あなたの名前。", duration: 5 },
        { type: "objective", text: "ブーケを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bouquet", label: "ブーケを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bouquet" }, volume: 0.6 },
        { type: "subtitle", text: "ブーケの花が、全て、萎れていく。花びらの下に、髪の毛。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "式場のオルガンが、ひとりでに、行進曲を弾き始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinpu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドレスの花嫁が、部屋の隅に、立っている。ベールの下の顔は、ずっと、こちらを向いたまま。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinpu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinpu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinpu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての鏡から、ドレスの花嫁が、一斉に歩み出す。ベールが上がる。あなたの顔が、笑っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinpu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinpu2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "チャペルの扉の向こうで、拍手が、始まる。一人分の、ゆっくりとした拍手。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinpu2", visible: true },
        { type: "move", target: "shinpu2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinpu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "結婚式場の新婦控室",
          text: "「おめでとうございます」\n翌朝、控室のドレスは、中に誰も入っていないまま、立っていた。胸元に、あなたの名札が、縫い付けられていた。",
        },
      ],
    })),
  ],
};
