import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「立体駐車場の三階」の演出データ。
 * 防犯モニター monitor3 → seisan → ryokin → manku の interact 連鎖、zone 発火の光、人影 unten / kyaku3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chusha-tatemono-p08v",
  title: "立体駐車場の三階",
  intro: [
    "閉場間際の立体駐車場。",
    "遠くで、タイヤの、きしむ音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "閉場間際の立体駐車場。車両確認を、始める。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor3", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor3" }, volume: 0.6 },
        { type: "subtitle", text: "三階の映像。全車が、出口の方を向いて、停まっている。昨日は、全て、逆向きだった。", duration: 5 },
        { type: "objective", text: "精算機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seisan", label: "精算機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seisan" }, volume: 0.6 },
        { type: "subtitle", text: "精算機に、見覚えのない車番。入庫時刻は、三十年前。料金は、あなたの、全財産。", duration: 5 },
        { type: "objective", text: "料金表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ryokin", label: "料金表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ryokin" }, volume: 0.6 },
        { type: "subtitle", text: "料金表の末尾。「出庫できない場合は、延長料金」。延長は、永遠に、加算される。", duration: 5 },
        { type: "objective", text: "満空表示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "manku", label: "満空表示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "manku" }, volume: 0.6 },
        { type: "subtitle", text: "満空表示が「満車」に変わる。同時に、全車のエンジンが、かかる。", duration: 5 },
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
        { type: "subtitle", text: "全車のヘッドライトが、一斉に点き、管理室を、白く照らす。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "unten", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外のスロープに、運転席の人影。エンジンをかけたまま、動かない。ライトが、こちらを、照らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "unten", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "unten", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "精算機の裏から、料金を払えなかった客が、這い出る。「まだ、出られない」と、繰り返す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku3", visible: false },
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
        { type: "lights", group: "cs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "精算機の裏から、這う音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku3", visible: true },
        { type: "move", target: "kyaku3", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "立体駐車場の三階",
          text: "「出庫は、できません」\n翌朝、立体駐車場の三階に、見覚えのない車が、一台。運転席に、あなたの、上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
