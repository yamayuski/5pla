import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「潜水艇の耐圧殻」の演出データ。
 * interact 連鎖、zone 発火、人影 kaiju / kaiju2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sensui-kyujo-8aar",
  title: "潜水艇の耐圧殻",
  intro: [
    "夜の水族館。",
    "ポンプの、低い唸り。",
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
        { type: "subtitle", text: "夜の水族館。展示潜水艇の内部を、点検する。", duration: 5 },
        { type: "objective", text: "小窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "komado", label: "小窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "komado" }, volume: 0.6 },
        { type: "subtitle", text: "小窓の外に、魚影。水槽の魚とは、違う。大きすぎる。", duration: 5 },
        { type: "objective", text: "水深計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suishin", label: "水深計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suishin" }, volume: 0.6 },
        { type: "subtitle", text: "水深計の針が、勝手に、回る。「千メートル」を、超える。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "valve", label: "バルブを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "valve" }, volume: 0.6 },
        { type: "subtitle", text: "バルブから、冷たい水が、滲む。展示のはずの、船内に、水が。", duration: 5 },
        { type: "objective", text: "酸素ボンベを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bombe", label: "酸素ボンベを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bombe" }, volume: 0.6 },
        { type: "subtitle", text: "酸素ボンベの残量が、減っている。誰かが、吸っている。", duration: 5 },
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
        { type: "subtitle", text: "船体が、きしり、と鳴る。外から、爪で、撫でるように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaiju", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小窓の外の暗闇に、巨大な、目玉。水槽にはいない、何かが、船体を、一周している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaiju", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaiju", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaiju2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小窓が、軋み、ひびが走る。水が、勢いよく、流れ込み、巨大な何かが、窓を覗き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaiju2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaiju2", visible: false },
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
        { type: "lights", group: "ss", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ハッチの把手が、外から、固定される。船内の水が、足首まで、上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ss", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaiju2", visible: true },
        { type: "move", target: "kaiju2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaiju2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaiju2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaiju2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "潜水艇の耐圧殻",
          text: "「浮上、できません」\n翌朝、展示潜水艇の窓に、内側から、あなたの手形が、残されていた。",
        },
      ],
    })),
  ],
};
