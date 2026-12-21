import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケの隣室」の演出データ。
 * interact 連鎖、zone 発火、人影 utau / utau2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-mukou-heya-5pdt",
  title: "カラオケの隣室",
  intro: [
    "夜のカラオケボックス。",
    "遠くで、誰かの、歌声。",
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
        { type: "subtitle", text: "夜のカラオケボックス。個室を、清掃して回る。", duration: 5 },
        { type: "objective", text: "個室の戸を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "heya3", label: "個室の戸を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "heya3" }, volume: 0.6 },
        { type: "subtitle", text: "モニターに、予約曲。歌手名の欄が、あなたの名前。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "monitor4", label: "モニターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor4" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、ひとりでに、ハウリングする。ハウリングの中に、囁き声。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "個室の戸の窓に、手が、ぺたりと、貼り付く。内側から、歌が、止む。", duration: 5 },
        { type: "objective", text: "受付電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uketsuke3", label: "受付電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "uketsuke3" }, volume: 0.6 },
        { type: "subtitle", text: "受付電話が、鳴る。「延長、なさいますか」と、女の声。", duration: 5 },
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
        { type: "subtitle", text: "隣室から、イントロが、鳴り出した。曲名は、読めない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "utau", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、背を向けて、歌う影。マイクを、握り、知らない歌詞を、あなたの声で、歌っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "utau", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "utau", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "utau2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての個室の画面が、一斉に、真っ赤になる。歌っていた影が、マイクを、突き出し、悲鳴を、浴びせる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "utau2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "utau2", visible: false },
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
        { type: "lights", group: "kr2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の個室の扉が、全て、閉まる。残り時間の表示が、ゼロに、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "utau2", visible: true },
        { type: "move", target: "utau2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "utau2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カラオケの隣室",
          text: "「延長、します」\n翌朝、カラオケの履歴に、あなたの、歌唱記録。曲名は、「あなたの、悲鳴」。",
        },
      ],
    })),
  ],
};
