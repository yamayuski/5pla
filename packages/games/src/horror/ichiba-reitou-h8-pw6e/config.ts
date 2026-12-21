import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市場の冷凍トラック」の演出データ。
 * interact 連鎖、zone 発火、人影 ir-hito / ir-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ichiba-reitou-h8-pw6e",
  title: "市場の冷凍トラック",
  intro: [
    "早朝の市場。",
    "フォークリフトの、遠い、警告音。",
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
        { type: "subtitle", text: "早朝の市場。バイトの初日。", duration: 5 },
        { type: "objective", text: "冷凍トラックを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "torakku", label: "冷凍トラックを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "torakku" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の品名欄。「人　一体」と、読める。", duration: 5 },
        { type: "objective", text: "発泡スチロール箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hako", label: "発泡スチロール箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hako" }, volume: 0.6 },
        { type: "subtitle", text: "発泡スチロールの箱から、爪で、擦る音。", duration: 5 },
        { type: "objective", text: "伝票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denpyo", label: "伝票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "フォークリフトのエンジンが、勝手にかかる。", duration: 5 },
        { type: "objective", text: "フォークリフトを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "forku", label: "フォークリフトを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "forku" }, volume: 0.6 },
        { type: "subtitle", text: "荷台の扉が、ゆっくり、閉まり、また、開く。中の荷が、近い。", duration: 5 },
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
        { type: "subtitle", text: "荷台の奥に、積み忘れの箱。箱から、冷気ではなく、体温。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ir-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "搬入口の暗がり、防寒着の人影。発泡スチロールの箱を、抱えて、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ir-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ir-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ir-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "箱を放り出し、人影が走る。防寒着の中が、空洞。霜だけが、喋る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ir-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ir-hito2", visible: false },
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
        { type: "lights", group: "ir", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "搬入口のシャッターが降りる。荷台の扉が、ばたん、ばたんと、続けて、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ir", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ir-hito2", visible: true },
        { type: "move", target: "ir-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ir-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ir-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ir-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市場の冷凍トラック",
          text: "「搬入、完了です」\n翌朝。トラックの荷台の隅に、新しい箱。伝票には、あなたの氏名。",
        },
      ],
    })),
  ],
};
