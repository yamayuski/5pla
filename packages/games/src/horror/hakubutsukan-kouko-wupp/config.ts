import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「考古資料館の土器接合」の演出データ。
 * 作業台 sagyodai → doki9 → nisshi → shuuzo の interact 連鎖、zone 発火の土器の軋み、人影 hakkutsu / hakkutsu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakubutsukan-kouko-wupp",
  title: "考古資料館の土器接合",
  intro: [
    "閉館後の考古資料館。",
    "収蔵庫の方から、乾いた土の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.07, 0.05], density: 0.025 },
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
        { type: "subtitle", text: "閉館後の資料館。土器の復元を引き継ぐ。", duration: 5 },
        { type: "objective", text: "作業台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sagyodai", label: "作業台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sagyodai" }, volume: 0.6 },
        { type: "subtitle", text: "接合した土器。隙間から、土の匂い。覗く細い指が、爪で、内側を、掻く。", duration: 5 },
        { type: "objective", text: "土器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "doki9", label: "土器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "doki9" }, volume: 0.6 },
        { type: "subtitle", text: "土器の内側に、無数の爪痕。底に、手のひらの、跡。年代は、昨日の日付。", duration: 5 },
        { type: "objective", text: "発掘日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nisshi", label: "発掘日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の最終頁。「掘り出したのは、人。復元したのは、私」。署名は、あなたの筆跡。", duration: 5 },
        { type: "objective", text: "収蔵庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shuuzo", label: "収蔵庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "shuuzo" }, volume: 0.6 },
        { type: "subtitle", text: "収蔵庫の扉の下から、土が、さらさらと、流れ出す。内側から、叩く、音。", duration: 5 },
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
        { type: "subtitle", text: "収蔵庫の全ての棚から、土器が、一斉に、軋む。破片の鳴る音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hakkutsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "収蔵庫の前に、泥だらけの発掘員の影。しゃがんで、床を、手で、掘り続けている。床には、傷ひとつ、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hakkutsu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hakkutsu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hakkutsu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "収蔵庫の扉が、土を落として開き、土器のかけらで形づくられた何かが、軋みながら、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hakkutsu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hakkutsu2", visible: false },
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
        { type: "lights", group: "hb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "収蔵庫の暗闇から、土を踏む、足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hakkutsu2", visible: true },
        { type: "move", target: "hakkutsu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hakkutsu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hakkutsu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hakkutsu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "考古資料館の土器接合",
          text: "「無断持出禁止」\n翌週の展示に、新しい土器が加わっていた。説明板には「出土年代　昨夜」。内側には、あなたの眼鏡のレンズが、焼き付いていた。",
        },
      ],
    })),
  ],
};
