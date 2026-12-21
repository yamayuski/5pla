import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「空港の遺失物預かり所」の演出データ。
 * 台帳 azukari → suitcase → shelf5 → naisen の interact 連鎖、zone 発火の掲示板、人影 ryokyaku / ryokyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rouka-kuukou-denwa-0onj",
  title: "空港の遺失物預かり所",
  intro: [
    "深夜の空港ターミナル。",
    "遠くで、搭乗案内の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.05, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "深夜の空港。遺失物の棚卸しを、する。", duration: 5 },
        { type: "objective", text: "預かり台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "azukari", label: "預かり台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "azukari" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最新の項目。「旅行者　一名」。受付日は、昨日。引き取り手は、現れていない。", duration: 5 },
        { type: "objective", text: "スーツケースを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suitcase", label: "スーツケースを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "suitcase" }, volume: 0.6 },
        { type: "subtitle", text: "スーツケースの名札は、あなたの名前。持ち上げると、中から、息づかいが、聞こえる。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shelf5", label: "棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shelf5" }, volume: 0.6 },
        { type: "subtitle", text: "棚の拾得物が、全て、あなたの持ち物。財布、鍵、定期券。靴まで、揃っている。", duration: 5 },
        { type: "objective", text: "館内電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "naisen", label: "館内電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "naisen" }, volume: 0.6 },
        { type: "subtitle", text: "館内電話が、鳴る。「お客様、搭乗手続きの、最終案内です」。出発は、既に、済んでいる。", duration: 5 },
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
        { type: "subtitle", text: "ターミナルの全ての、電光掲示板が、「遅延」から「欠航」へ、切り替わる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryokyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外のロビーに、荷物を持たない旅行者。出発ゲートを探すように、同じ場所を、ぐるぐると歩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryokyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryokyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryokyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の全てのスーツケースが、一斉に開く。中から、旅行者が、体を折りたたんだまま、這い出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryokyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryokyaku2", visible: false },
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
        { type: "lights", group: "rk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "スーツケースの開く音が、棚の奥から、連なって聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryokyaku2", visible: true },
        { type: "move", target: "ryokyaku2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryokyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "空港の遺失物預かり所",
          text: "「搭乗は、締め切りました」\n翌朝、遺失物の台帳に、新しい項目。「旅行者　一名（男性、三十代）」。引き取り手は、まだ、いない。",
        },
      ],
    })),
  ],
};
