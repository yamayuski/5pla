import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駅の落とし物センター」の演出データ。
 * interact 連鎖、zone 発火、人影 ojisan3 / ojisan4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ochimono-center-aaxr",
  title: "駅の落とし物センター",
  intro: [
    "閉庁後の駅の保管室。",
    "遠くで、電車の通過音。",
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
        { type: "subtitle", text: "閉庁後の駅。預かり品を、台帳と突き合わせる。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "台帳にない傘が一本。持ち主欄に、あなたの名。受付日は、明日。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daicho", label: "台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daicho" }, volume: 0.6 },
        { type: "subtitle", text: "預かり棚の品に、全て同じ値札。「取りに来ない人」。", duration: 5 },
        { type: "objective", text: "預かり棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tana8", label: "預かり棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tana8" }, volume: 0.6 },
        { type: "subtitle", text: "遺失物の箱の底に、あなたの鍵。家の鍵が、なぜ、ここに。", duration: 5 },
        { type: "objective", text: "遺失物の箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hako5", label: "遺失物の箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hako5" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、一本残らず、濡れている。外は、晴れていたのに。", duration: 5 },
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
        { type: "subtitle", text: "構内放送が、止まる。最終電車の音が、遠ざかる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ojisan3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の陰に、コートの男。置かれた傘を一本ずつ開いて、中を、覗き込んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ojisan3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ojisan3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ojisan4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての傘が一斉に開く。傘の下から、濡れた顔が、びっしりと、こちらを見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ojisan4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ojisan4", visible: false },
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
        { type: "lights", group: "oc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓口の呼び鈴が、鳴る。誰もいないはずの、外側から。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "oc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ojisan4", visible: true },
        { type: "move", target: "ojisan4", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ojisan4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojisan4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojisan4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駅の落とし物センター",
          text: "「お忘れ物です」\n翌朝、保管室に、新しい預かり品が一つ増えていた。品名は、「人」。持ち主欄は、空白だった。",
        },
      ],
    })),
  ],
};
