import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「キャンプ場の炊事棟」の演出データ。
 * interact 連鎖、zone 発火、人影 cp-hito / cp-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "camp-e-xhe2",
  title: "キャンプ場の炊事棟",
  intro: [
    "山の夜のキャンプ場。",
    "虫の声、遠い沢の音。",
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
        { type: "subtitle", text: "閉鎖後の見回り。炊事棟の水漏れを、確認しに行く。", duration: 5 },
        { type: "objective", text: "流し場を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nagashi", label: "流し場を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagashi" }, volume: 0.6 },
        { type: "subtitle", text: "蛇口から、一滴、水が、落ちる。", duration: 5 },
        { type: "objective", text: "蛇口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jaguchi", label: "蛇口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "jaguchi" }, volume: 0.6 },
        { type: "subtitle", text: "流し場の底で、何かが、ことりと、鳴る。", duration: 5 },
        { type: "objective", text: "薪棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "makidana", label: "薪棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "makidana" }, volume: 0.6 },
        { type: "subtitle", text: "薪棚の薪が、崩れる。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の紙が、一枚、はがれる。", duration: 5 },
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
        { type: "subtitle", text: "掲示板の宿泊者名簿。今夜の欄に、あなたの名前だけが、何度も、重ねて、書かれている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cp-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "炊事棟の外れ。雨合羽の人影が、薪棚の影から、斧を引きずって、あなたの背を、ずっと、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cp-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cp-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cp-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蛇口が、爆ぜ、雨合羽の人影が、水と、一緒に、流し場の下から、這い出て、あなたの足を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cp-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cp-hito2", visible: false },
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
        { type: "lights", group: "cp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "管理小屋の戸が、内側から、押さえられる。炊事棟の灯りが、一つずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cp-hito2", visible: true },
        { type: "move", target: "cp-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cp-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cp-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cp-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "キャンプ場の炊事棟",
          text: "「ごちそうさま、でした」\n翌朝、流し場に、あなたの分の、洗い物が、きれいに、並んでいる。",
        },
      ],
    })),
  ],
};
