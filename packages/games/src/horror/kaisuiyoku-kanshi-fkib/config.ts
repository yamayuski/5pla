import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「海水浴場の監視塔」の演出データ。
 * 双眼鏡 soganko → buoy → musen3 → ukiwa の interact 連鎖、zone 発火の波、人影 oyogi / kaii2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaisuiyoku-kanshi-fkib",
  title: "海水浴場の監視塔",
  intro: [
    "営業終了後の海水浴場。",
    "遠くで、波の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.035, 0.04, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "営業終了後の海水浴場。監視塔で、遊泳区域を見張る。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "soganko", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "soganko" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡の先のブイが、数えるたび、一つずつ、岸に、近づく。最後の一つは、塔の真下。", duration: 5 },
        { type: "objective", text: "ブイの図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "buoy", label: "ブイの図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "buoy" }, volume: 0.6 },
        { type: "subtitle", text: "ブイの図。区域内の遊泳者数は、「一」。今、その一人は、塔の中。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen3", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen3" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、遊泳者の声。「助けて」。距離は、塔から、三メートル。", duration: 5 },
        { type: "objective", text: "浮輪を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ukiwa", label: "浮輪を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ukiwa" }, volume: 0.6 },
        { type: "subtitle", text: "救命浮輪が、濡れている。内側に、手の跡。引き上げられたのは、あなたの手。", duration: 5 },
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
        { type: "subtitle", text: "波の音が、塔の下まで、満ちてくる。ライトが、波に合わせて、点滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oyogi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の砂浜に、びしょ濡れの海水浴客。海に背を向けて、塔を、見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oyogi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oyogi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaii2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "塔の外階段から、海藻をまとった人影が、這い上がってくる。足跡は、海から、続いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaii2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaii2", visible: false },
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
        { type: "subtitle", text: "外階段を、濡れた足が、一段ずつ、上る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaii2", visible: true },
        { type: "move", target: "kaii2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaii2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaii2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaii2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "海水浴場の監視塔",
          text: "「遊泳区域、異常なし」\n翌朝、浜に、あなたのサンダルが、一足、揃えて、置かれていた。ブイは、全て、岸へ、寄せられていた。",
        },
      ],
    })),
  ],
};
