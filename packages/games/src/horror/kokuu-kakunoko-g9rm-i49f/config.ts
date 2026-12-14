import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「格納庫の整備点検」の演出データ。
 * interact 連鎖、zone 発火、人影 kokuu-hito / kokuu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kokuu-kakunoko-g9rm-i49f",
  title: "格納庫の整備点検",
  intro: [
    "夜の格納庫。",
    "工具の反響音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.5] },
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
        { type: "subtitle", text: "夜の格納庫。機体を、点検する。", duration: 5 },
        { type: "objective", text: "機体を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kitai", label: "機体を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kitai" }, volume: 0.6 },
        { type: "subtitle", text: "機内に入る。座席の背もたれが、すべて、こちらを向いて、倒れている。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kougu", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kougu" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱のスパナが、一本、足りない。機体のどこかから、金属を、叩く音。", duration: 5 },
        { type: "objective", text: "点検表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenken", label: "点検表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tenken" }, volume: 0.6 },
        { type: "subtitle", text: "点検表の搭乗者数が、書き換わる。百八十四名。機体は、小型機。", duration: 5 },
        { type: "objective", text: "牽引車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kenin", label: "牽引車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenin" }, volume: 0.6 },
        { type: "subtitle", text: "牽引車のエンジンが、ひとりでに、かかる。ライトが、あなたを、照らす。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭上の機体で、シートベルトの、外れる音。ひとつ、またひとつ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kokuu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "格納庫の奥、制服の人影。機体のタラップを、ゆっくり、降りてくる。足音は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kokuu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kokuu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kokuu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "機体の全ての窓に、顔が、ずらりと貼りつく。タラップの人影が、目の前で、口を開ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kokuu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kokuu-hito2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "格納庫の大扉が、重く、閉じる。機体の、乗降口が、ゆっくり、開く。内側に、無数の、人影。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kokuu-hito2", visible: true },
        { type: "move", target: "kokuu-hito2", to: [0.0, 0.0, 6.75], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kokuu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokuu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokuu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "格納庫の整備点検",
          text: "「ご搭乗、ありがとう」\n翌朝、整備士が点検した機体の座席に、搭乗者名簿にない、あなたの、シートベルトが、締められていた。",
        },
      ],
    })),
  ],
};
