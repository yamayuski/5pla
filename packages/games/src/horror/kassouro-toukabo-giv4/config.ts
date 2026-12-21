import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「滑走路灯火の保守車」の演出データ。
 * interact 連鎖、zone 発火、人影 hikouki-h / hikouki-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kassouro-toukabo-giv4",
  title: "滑走路灯火の保守車",
  intro: [
    "閉鎖後の夜の滑走路。",
    "遠くで、エンジンの低い音。",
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
        { type: "subtitle", text: "閉鎖後の夜の滑走路。灯火の点検を、する。", duration: 5 },
        { type: "objective", text: "灯火制御盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "toka", label: "灯火制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "toka" }, volume: 0.6 },
        { type: "subtitle", text: "灯火制御盤の滑走路灯が、一列ずつ、点灯していく。誰も、操作していない。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "musen3", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen3" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、管制の声。「離陸を許可する。滑走路に、一名」。", duration: 5 },
        { type: "objective", text: "吹流しを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fukinagashi", label: "吹流しを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukinagashi" }, volume: 0.6 },
        { type: "subtitle", text: "吹流しが、風もないのに、横に、はためく。向きは、滑走路の、こちら側。", duration: 5 },
        { type: "objective", text: "点検車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hoshusha", label: "点検車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hoshusha" }, volume: 0.6 },
        { type: "subtitle", text: "点検車のドアが、開いている。運転席に、濡れた、飛行帽が、置かれている。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、ジェットエンジンの、低い唸り。滑走路は、閉鎖されたはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hikouki-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の滑走路に、フライトジャケットの人影。滑走路灯の列の上を、歩いてくる。顔に、ひび割れた、ゴーグル。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hikouki-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hikouki-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hikouki-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外に、巨大な機体の影。着陸灯が、窓を、真っ白に、塗りつぶし、轟音と共に、機首が、詰所へ、突っ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hikouki-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hikouki-h2", visible: false },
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
        { type: "lights", group: "ks2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "滑走路灯が、全て、詰所の方を、向く。着陸灯の光が、窓から、差し込み、動かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hikouki-h2", visible: true },
        { type: "move", target: "hikouki-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hikouki-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hikouki-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hikouki-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "滑走路灯火の保守車",
          text: "「着陸許可」\n翌朝、滑走路の端に、誰かの足跡が、点々と、残っていた。詰所に、あなたの、点検手袋だけが、置かれていた。",
        },
      ],
    })),
  ],
};
