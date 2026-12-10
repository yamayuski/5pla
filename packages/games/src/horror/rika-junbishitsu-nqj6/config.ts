import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「理科準備室の標本棚」の演出データ。
 * 標本棚 jars → model → scope → chalk の interact 連鎖、zone 発火の屈折灯、人影 kobone / sensei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rika-junbishitsu-nqj6",
  title: "理科準備室の標本棚",
  intro: [
    "放課後の理科準備室。",
    "薬品の匂いと、遠い校庭の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.02 },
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
        { type: "subtitle", text: "放課後の準備室。標本の瓶を、棚に戻す。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jars", label: "標本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jars" }, volume: 0.6 },
        { type: "subtitle", text: "瓶の中の小さな骨格が、昨日より、大きい。指の骨が、ガラスに、触れている。", duration: 5 },
        { type: "objective", text: "人体模型を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "model", label: "人体模型を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "model" }, volume: 0.6 },
        { type: "subtitle", text: "人体模型の内臓パーツが、一つ足りない。かわりに、温かい何かが、入っている。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "scope", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "scope" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡のプレパラート。拡大された、見覚えのある、瞳。こちらを、見ている。", duration: 5 },
        { type: "objective", text: "黒板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chalk", label: "黒板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chalk" }, volume: 0.6 },
        { type: "subtitle", text: "黒板に、今日の日付と、「一名、標本になりました」の文字。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "準備室の灯りが、チカチカと、瓶の中で、屈折する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kobone", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "人体模型の隣に、もう一体、立っている。さっきまで、無かった。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kobone", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kobone", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sensei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "黒板の前に、白衣の人影。チョークを持つ手だけ、骨。ゆっくり、振り返る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sensei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sensei2", visible: false },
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
        { type: "subtitle", text: "棚の瓶が、ひとつずつ、カタカタと、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei2", visible: true },
        { type: "move", target: "sensei2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "理科準備室の標本棚",
          text: "「標本　整理完了」\n翌朝、棚の最後の空き瓶に、あなたの名札が、貼られていた。瓶の中身は、まだ、温かかった。",
        },
      ],
    })),
  ],
};
