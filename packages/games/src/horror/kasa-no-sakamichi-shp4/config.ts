import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「傘をさす坂道」の演出データ。
 * interact 連鎖、zone 発火、人影 sasu / sasu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasa-no-sakamichi-shp4",
  title: "傘をさす坂道",
  intro: [
    "雨の坂道。",
    "遠くで、雨音。",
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
        { type: "subtitle", text: "雨の夜の坂道。傘をさして、下る。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "denchu3", label: "電柱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "denchu3" }, volume: 0.6 },
        { type: "subtitle", text: "カーブミラーに、後ろの人影。傘の骨が、あなたの傘に、触れている。", duration: 5 },
        { type: "objective", text: "カーブミラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror3", label: "カーブミラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mirror3" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の釣り銭が、落ちる。取り出し口に、濡れた手。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jihanki3", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "jihanki3" }, volume: 0.6 },
        { type: "subtitle", text: "側溝の水が、坂を、逆流する。流れの向こうから、足音。", duration: 5 },
        { type: "objective", text: "側溝を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "koukou", label: "側溝を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "koukou" }, volume: 0.6 },
        { type: "subtitle", text: "電柱の灯りが、一つずつ、消える。傘の下が、暗くなる。", duration: 5 },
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
        { type: "subtitle", text: "傘に、雨が、ぽつ、ぽつ、当たる。もう一つ、傘を、打つ音が、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sasu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "坂の下に、傘をさした、人影。傘が、ぶ厚く、顔が、見えない。あなたの歩調を、真似している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sasu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sasu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sasu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての傘が、一斉に、閉じる。傘の下の闇が、あなたの頭上に、覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sasu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sasu2", visible: false },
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
        { type: "lights", group: "kz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "坂の下の道が、霧に、閉ざされる。後ろから、傘が、ぴたりと、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sasu2", visible: true },
        { type: "move", target: "sasu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sasu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sasu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sasu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "傘をさす坂道",
          text: "「入れてください」\n翌朝、坂道の電柱の下に、あなたの傘が、閉じたまま、立てかけられていた。",
        },
      ],
    })),
  ],
};
