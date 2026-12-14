import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カセットテープの遺言」の演出データ。
 * interact 連鎖、zone 発火、人影 cy-hito / cy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "cassette-yuigon-c9-kfg1",
  title: "カセットテープの遺言",
  intro: [
    "夜の書斎。",
    "テープの、回る音。",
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
        { type: "subtitle", text: "祖父の遺品整理。書斎で、一本のカセットを見つける。", duration: 5 },
        { type: "objective", text: "レコーダーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "recorder", label: "レコーダーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "recorder" }, volume: 0.6 },
        { type: "subtitle", text: "「いま、孫が、本棚を、見る」。見た瞬間に、本が、一冊、落ちる。", duration: 5 },
        { type: "objective", text: "本棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hondana", label: "本棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "テープの声。「文机の引き出しは、あけるな」。すでに、手が、かかっている。", duration: 5 },
        { type: "objective", text: "文机を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsukue", label: "文机を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "柱の傷。子どもの身長の記録。一番上が、いまの、あなたの高さ。日付は、明日。", duration: 5 },
        { type: "objective", text: "柱の傷を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kizu", label: "柱の傷を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kizu" }, volume: 0.6 },
        { type: "subtitle", text: "声が、ささやく。「孫よ、振り向くな。うしろに、わしが、おる」", duration: 5 },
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
        { type: "subtitle", text: "祖父の声。「いま、孫が、テープに、気づいた」。まだ、再生ボタンは、押していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書斎の奥、着物姿の人影。背を向けて、文机に、向かっている。テープの声と、同じ、独り言。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "祖父が、ゆっくり振り向く。口が、あなたの動きを、実況している。「いま、背後に、立った」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cy-hito2", visible: false },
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
        { type: "lights", group: "cy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "襖が、閉まり、テープの回転が、速くなる。声が、重なり、ひとつの、早口に変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cy-hito2", visible: true },
        { type: "move", target: "cy-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カセットテープの遺言",
          text: "「いま、孫の、肩に、手を、置いた」\nテープは、そこで終わった。翌日、祖父の書斎には、巻き戻されたテープと、あなたの、鞄だけ。",
        },
      ],
    })),
  ],
};
