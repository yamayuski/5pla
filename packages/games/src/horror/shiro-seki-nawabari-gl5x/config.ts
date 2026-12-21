import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「マンションの管理人室」の演出データ。
 * interact 連鎖、zone 発火、人影 nagai / nagai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiro-seki-nawabari-gl5x",
  title: "マンションの管理人室",
  intro: [
    "夜のマンション。",
    "遠くで、エレベーターの音。",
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
        { type: "subtitle", text: "夜のマンション。管理人室で、防犯カメラを、見張る。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor3", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor3" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの廊下に、背の高い、影。三階、四階、五階。確実に、降りてくる。", duration: 5 },
        { type: "objective", text: "鍵棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagidana", label: "鍵棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagidana" }, volume: 0.6 },
        { type: "subtitle", text: "鍵棚の鍵が、一つ、足りない。管理人室の、合鍵。", duration: 5 },
        { type: "objective", text: "宅配ボックスを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "takuhai", label: "宅配ボックスを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "takuhai" }, volume: 0.6 },
        { type: "subtitle", text: "宅配ボックスが、勝手に、開く。中に、あなたの靴。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post3", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "post3" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けに、投函の音。受けたのは、「管理人あて」の封筒。", duration: 5 },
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
        { type: "subtitle", text: "モニターの廊下の端に、影が、一瞬、横切った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nagai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "郵便受けの前に、天井に頭がつくほどの、影。モニターに、映っていた通りの、姿勢で。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nagai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nagai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nagai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのモニターが、同時に、真っ白になる。背の高い影が、天井を擦り、折れ曲がって、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nagai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nagai2", visible: false },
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
        { type: "lights", group: "mn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "オートロックの扉が、全て、閉まる。モニターの影が、一階に、着いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nagai2", visible: true },
        { type: "move", target: "nagai2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nagai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "マンションの管理人室",
          text: "「管理人さん、いつも、ありがとう」\n翌朝、管理人室の防犯モニターに、あなたの背中が、映っていた。",
        },
      ],
    })),
  ],
};
