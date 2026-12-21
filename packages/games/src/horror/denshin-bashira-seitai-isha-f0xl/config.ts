import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電柱点検の高所作業車」の演出データ。
 * interact 連鎖、zone 発火、人影 denchu-hito / denchu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "denshin-bashira-seitai-isha-f0xl",
  title: "電柱点検の高所作業車",
  intro: [
    "夜の電柱沿い。",
    "電線の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の住宅街。電柱を、点検する。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "pole", label: "電柱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "pole" }, volume: 0.6 },
        { type: "subtitle", text: "電柱の足場ボルトに、素手の、握り跡。上から、順に、あなたの方へ、降りてくる。", duration: 5 },
        { type: "objective", text: "変圧器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "trans", label: "変圧器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "trans" }, volume: 0.6 },
        { type: "subtitle", text: "変圧器の表示が、「通電中」。ブレーカーは、切ったはず。唸りが、人の、声。", duration: 5 },
        { type: "objective", text: "バケットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bucket", label: "バケットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "バケットの床に、泥の足跡。上がっていない、バケットに。", duration: 5 },
        { type: "objective", text: "工具袋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tool", label: "工具袋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tool" }, volume: 0.6 },
        { type: "subtitle", text: "工具袋の中の、ペンチが、全部、閉じている。握る力で、折れ曲がっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "電線が、ぶうん、と、唸る。送電は、止めているはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "denchu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "電柱の中ほど、作業着の人影。足場ボルトに、足を掛け、じっと、貼りついている。顔だけ、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "denchu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "denchu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "denchu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "バケットが、がくん、と、落ちる。電柱の上から、人影が、逆さまに、顔を、突き出す。眼が、白い。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "denchu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "denchu-hito2", visible: false },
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
        { type: "lights", group: "dn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "作業車の全灯が、落ちる。電線が、バチバチ、と、火花を散らす。電柱の上から、無数の、人影が、降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "denchu-hito2", visible: true },
        { type: "move", target: "denchu-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "denchu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "denchu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "denchu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電柱点検の高所作業車",
          text: "「そこ、わたしの、はしら」\n翌朝、電柱の足場ボルトに、あなたの作業手袋が、握ったまま、ぶら下がっていた。手は、なかった。",
        },
      ],
    })),
  ],
};
