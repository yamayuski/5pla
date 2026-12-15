import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「体育館の避難所の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 hg-hito / hg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rinji-hinan-gym-j2-k83b",
  title: "体育館の避難所の点呼",
  intro: [
    "台風の夜。",
    "体育館を叩く、風雨。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "台風を逃れて、体育館の避難所へ。", duration: 5 },
        { type: "objective", text: "名簿机を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "名簿机を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の山が、呼吸に合わせて、上下する。", duration: 5 },
        { type: "objective", text: "毛布の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "備蓄倉庫の中から、誰かの、鼻歌。", duration: 5 },
        { type: "objective", text: "備蓄倉庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bichiku", label: "備蓄倉庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bichiku" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、一つ、消える。体育館の隅が、暗くなる。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijotou", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "hijotou" }, volume: 0.6 },
        { type: "subtitle", text: "放送。「点呼を、とります。名前を、呼ばれたら、お返事を」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "名簿の最後の行が、あなたの筆跡で、途中まで、書かれている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "体育館の奥、毛布をかぶった人影。じっと、座ったまま、あなたの方を向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布が落ちる。中は、空洞。濡れた手が、あなたの名前を、呼びながら、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hg-hito2", visible: false },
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
        { type: "lights", group: "hg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出入口のシャッターが、風で、降りる。暗がりで、返事が、あなたの声で、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hg-hito2", visible: true },
        { type: "move", target: "hg-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "体育館の避難所の点呼",
          text: "「全員、そろいました」\n翌朝、避難者名簿。台風で亡くなった人の欄に、あなたの名前。最終確認は、昨夜、〇時。",
        },
      ],
    })),
  ],
};
