import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「閉ざされた別荘の冷蔵庫」の演出データ。
 * 冷蔵庫 reizo → shokutaku → mado3 → gomi の interact 連鎖、zone 発火の唸り、人影 tsuma / shufu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bessou-reizouko-6jib",
  title: "閉ざされた別荘の冷蔵庫",
  intro: [
    "オフシーズンの別荘。",
    "遠くの波音と、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "オフシーズンの別荘。冷蔵庫の中身を、処分する。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reizo", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "reizo" }, volume: 0.6 },
        { type: "subtitle", text: "期限切れの牛乳を捨てて、扉を閉める。開けると、同じ牛乳が、新しい日付で、戻っている。", duration: 5 },
        { type: "objective", text: "食卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shokutaku", label: "食卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shokutaku" }, volume: 0.6 },
        { type: "subtitle", text: "食卓に、二人分の食器。今夜の献立は、あなたが、冷蔵庫に入れた、覚えのない、作り置き。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado3", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado3" }, volume: 0.6 },
        { type: "subtitle", text: "窓に、家族の影。庭から、食卓を、のぞいている。全員の手に、皿。", duration: 5 },
        { type: "objective", text: "ゴミ袋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gomi", label: "ゴミ袋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ袋の中に、捨てた食品が、全部、元の形に戻って、袋の内側から、膨らむ。", duration: 5 },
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
        { type: "subtitle", text: "冷蔵庫のモーターが、唸りを増す。電灯が、冷蔵庫から、一番遠い灯りから、順に、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuma", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食卓の椅子に、人影。前に、皿が、二枚。片方の皿は、空。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuma", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuma", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shufu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "勝手口の闇から、エプロンの人影。包丁の音だけを、立てながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shufu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shufu", visible: false },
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
        { type: "lights", group: "bs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "勝手口から、包丁を研ぐ音が、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shufu", visible: true },
        { type: "move", target: "shufu", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shufu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shufu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shufu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "閉ざされた別荘の冷蔵庫",
          text: "「ごちそうさま」\n翌朝、管理会社が来ると、冷蔵庫の中には、あなたの作った覚えのない、四人分の作り置きと、あなたの名前のついた、一人分の皿があった。",
        },
      ],
    })),
  ],
};
