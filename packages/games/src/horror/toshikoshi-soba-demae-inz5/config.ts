import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「年越し蕎麦の出前」の演出データ。
 * interact 連鎖、zone 発火、人影 soba-hito / soba-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "toshikoshi-soba-demae-inz5",
  title: "年越し蕎麦の出前",
  intro: [
    "大晦日の夜。",
    "遠くで、除夜の鐘。",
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
        { type: "subtitle", text: "大晦日の夜。出前を、届ける。", duration: 5 },
        { type: "objective", text: "炬燵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kotatsu", label: "炬燵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kotatsu" }, volume: 0.6 },
        { type: "subtitle", text: "炬燵の上のどんぶり。四つのはずが、五つ。五つ目に、あなたの名前の、箸。", duration: 5 },
        { type: "objective", text: "どんぶりを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "donburi", label: "どんぶりを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "donburi" }, volume: 0.6 },
        { type: "subtitle", text: "テレビの紅白が、砂嵐。ノイズの中に、あなたの後ろ姿が、映る。", duration: 5 },
        { type: "objective", text: "テレビを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tv", label: "テレビを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tv" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の遺影が、四枚。一枚、あなたの写真と、入れ替わっている。", duration: 5 },
        { type: "objective", text: "仏壇を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "butsudan", label: "仏壇を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "butsudan" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の注文時刻が、五年前の、大晦日。", duration: 5 },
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
        { type: "subtitle", text: "奥の座敷から、ずず、と、麺をすする音。家の電気は、点いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "soba-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "炬燵の向かいに、四人の、影。背中合わせで、座って、蕎麦を、すすっている。音だけが、大きい。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "soba-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "soba-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "soba-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "テレビが、爆音で、除夜の鐘を、鳴らす。四つの影が、振り返る。顔が、麺に、覆われている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "soba-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "soba-hito2", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "除夜の鐘が、鳴り出す。座敷の襖が、一枚ずつ、閉まる。四つの影が、ゆっくり、立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "soba-hito2", visible: true },
        { type: "move", target: "soba-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "soba-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soba-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soba-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "年越し蕎麦の出前",
          text: "「そば、のびちゃう、よ」\n翌朝、座敷には、湯気の立つ、どんぶりが、五つ。五つ目の前に、あなたの上着が、座っていた。",
        },
      ],
    })),
  ],
};
