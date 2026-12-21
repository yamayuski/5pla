import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「運動部の部室の寄せ書き」の演出データ。
 * 色紙 irogami → locker7 → board3 → unif の interact 連鎖、zone 発火の掛け声、人影 buin / buin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakyuubu-bushitsu-kgsq",
  title: "運動部の部室の寄せ書き",
  intro: [
    "卒業式前夜の部室。",
    "グラウンドから、風の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.045, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "卒業式前夜の部室。荷物を、片づける。", duration: 5 },
        { type: "objective", text: "寄せ書きを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "irogami", label: "寄せ書きを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "irogami" }, volume: 0.6 },
        { type: "subtitle", text: "寄せ書きの一番下に、知らない筆跡。「先輩、まだ、帰らないで」。名前は、墨で潰されている。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "locker7", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "locker7" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの一つに、あなたの名前のテープ。開けると、あなたの制服が、濡れて入っている。", duration: 5 },
        { type: "objective", text: "ホワイトボードを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "board3", label: "ホワイトボードを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "board3" }, volume: 0.6 },
        { type: "subtitle", text: "ホワイトボードの出席簿。部員数、一名多い。多いのは、あなたの背番号。", duration: 5 },
        { type: "objective", text: "ユニフォームを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "unif", label: "ユニフォームを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "unif" }, volume: 0.6 },
        { type: "subtitle", text: "ユニフォームの背番号が、全て、あなたの背番号に、書き換わる。ハンガーが、一斉に、揺れる。", duration: 5 },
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
        { type: "subtitle", text: "グラウンドから、部活の掛け声。一斉に、止まる。ロッカーの扉が、一つ、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "buin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部室の窓の外、グラウンドに、ユニフォームの影。全員、ボールを持たず、一列で、部室の方を向いて立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "buin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "buin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "buin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ロッカーが、一つずつ、内側から開く。全てのロッカーの中に、同じ背番号が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "buin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "buin2", visible: false },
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
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部室の外の足音が、窓の下に、集まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "buin2", visible: true },
        { type: "move", target: "buin2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "buin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "buin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "buin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "運動部の部室の寄せ書き",
          text: "「先輩、まだ、帰らないで」\n翌朝、部室の寄せ書きに、新しい一行。「ずっと、ここで」。筆跡は、あなたの、字だった。",
        },
      ],
    })),
  ],
};
