import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガソリンスタンドの無人給油」の演出データ。
 * 給油機 pump2 → cam → tire → key2 の interact 連鎖、zone 発火の照明、人影 untenshu / kuruma、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gas-stand-yakan-jy3v",
  title: "ガソリンスタンドの無人給油",
  intro: [
    "深夜の無人スタンド。",
    "蛍光灯の虫の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.015 },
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
        { type: "subtitle", text: "深夜の無人スタンド。閉店作業で、給油機の履歴を確認する。", duration: 5 },
        { type: "objective", text: "給油機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "pump2", label: "給油機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "pump2" }, volume: 0.6 },
        { type: "subtitle", text: "履歴は、今夜だけで、三十件。全部、満タン。車種欄が、あなたの靴のサイズ。", duration: 5 },
        { type: "objective", text: "監視画面を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cam", label: "監視画面を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "cam" }, volume: 0.6 },
        { type: "subtitle", text: "監視カメラの映像。給油機の前に、人影が、立つ。事務所の窓の外に、同じ場所。", duration: 5 },
        { type: "objective", text: "タイヤ棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tire", label: "タイヤ棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tire" }, volume: 0.6 },
        { type: "subtitle", text: "積まれたタイヤが、いつの間にか、人が座れる、高さに。", duration: 5 },
        { type: "objective", text: "鍵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "key2", label: "鍵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "key2" }, volume: 0.6 },
        { type: "subtitle", text: "洗車機の鍵が、握られていた。手の中が、温かい。誰かの、体温。", duration: 5 },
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
        { type: "subtitle", text: "スタンドの照明が、給油機から順に、落ちる。ホースが、床を、這う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の給油機の前に、運転手の影。エンジンを切った車の、運転席が、無人のまま、こちらを向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kuruma", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "事務所の奥から、ガソリンの匂いをまとった影。ホースを引きずり、一歩ずつ、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kuruma", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kuruma", visible: false },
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
        { type: "lights", group: "gs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外から、給油の「カチッ」という音が、続けて鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kuruma", visible: true },
        { type: "move", target: "kuruma", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kuruma", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuruma" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuruma" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガソリンスタンドの無人給油",
          text: "「ご利用ありがとうございました」\n翌朝、無人スタンドの最後の給油記録は、あなたの名前で、「満タン」だった。タンクの底に、あなたの腕時計が、沈んでいた。",
        },
      ],
    })),
  ],
};
