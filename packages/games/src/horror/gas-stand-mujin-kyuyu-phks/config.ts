import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人ガソリンスタンドの給油」の演出データ。
 * interact 連鎖、zone 発火、人影 gas-kage / gas-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gas-stand-mujin-kyuyu-phks",
  title: "無人ガソリンスタンドの給油",
  intro: [
    "深夜の国道沿い。",
    "自動ドアの、機械音。",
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
        { type: "subtitle", text: "深夜の無人スタンド。給油する。", duration: 5 },
        { type: "objective", text: "給油機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyuyuki", label: "給油機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kyuyuki" }, volume: 0.6 },
        { type: "subtitle", text: "精算機の画面に、「前のお客様」。入力された名前は、あなたの名。", duration: 5 },
        { type: "objective", text: "精算機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seisan", label: "精算機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "seisan" }, volume: 0.6 },
        { type: "subtitle", text: "防犯モニターの映像に、あなたの車の隣に、もう一台。運転席に、人影。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monitor", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "灯油缶が、ずれている。蓋から、液が、こぼれ、床に、足跡を、描く。", duration: 5 },
        { type: "objective", text: "灯油缶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "touyu", label: "灯油缶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "touyu" }, volume: 0.6 },
        { type: "subtitle", text: "給油機のレシートが、勝手に、印字される。「出られません」。", duration: 5 },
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
        { type: "subtitle", text: "ガソリンの数字が、止まらない。満タンの、はず。タンクは、とうに、溢れている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gas-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、給油機の陰に、ずぶ濡れの人影。ホースを、握って、自分に、かけている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gas-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gas-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gas-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "給油機が、一斉に、点灯。ホースを持った人影が、窓ガラスに、ぴたり、と、貼りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gas-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gas-kage2", visible: false },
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
        { type: "subtitle", text: "自動ドアが、閉じたまま、動かない。外の給油機が、すべて、同時に、稼働音を、上げる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gas-kage2", visible: true },
        { type: "move", target: "gas-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gas-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gas-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gas-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人ガソリンスタンドの給油",
          text: "「まんたん、です」\n翌朝、スタンドの給油機の前に、あなたの車だけが、残っていた。タンクの中身は、空だった。",
        },
      ],
    })),
  ],
};
