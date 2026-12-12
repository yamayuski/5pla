import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保守基地の夜間作業」の演出データ。
 * interact 連鎖、zone 発火、人影 josha / josha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinkansen-hozen-1ota",
  title: "保守基地の夜間作業",
  intro: [
    "夜の車両基地。",
    "遠くで、貨物の汽笛。",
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
        { type: "subtitle", text: "夜の新幹線保守基地。車両の点検を、始める。", duration: 5 },
        { type: "objective", text: "車両を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sharyo", label: "車両を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sharyo" }, volume: 0.6 },
        { type: "subtitle", text: "車両の窓に、手形。内側から、無数に、重なっている。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kogu", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kogu" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱のハンマーが、一本、足りない。点検ピットの底から、金属を叩く音。", duration: 5 },
        { type: "objective", text: "点検ピットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pit", label: "点検ピットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pit" }, volume: 0.6 },
        { type: "subtitle", text: "作業指示板。「本日の乗車　満席」。担当者の欄が、あなたの名前。", duration: 5 },
        { type: "objective", text: "作業指示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shiji", label: "作業指示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "shiji" }, volume: 0.6 },
        { type: "subtitle", text: "車内灯が、一両ずつ、点いていく。座席の全てに、人影。", duration: 5 },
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
        { type: "subtitle", text: "車内から、アナウンスのチャイムが、一音だけ、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "josha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車両の窓に、乗客の影。あなたが点検の灯りを向けると、全員が、同時に、顔を向ける。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "josha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "josha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "josha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車両のドアが、一斉に開く。無人のはずの座席から、無数の乗客が、立ち上がり、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "josha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "josha2", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車両のドアが、一斉に閉まる。出口の方向に、ホームの長い列が、現れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "josha2", visible: true },
        { type: "move", target: "josha2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "josha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "josha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "josha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保守基地の夜間作業",
          text: "「ご乗車、ありがとうございます」\n翌朝、無人のはずの車両が、定刻に、出発していた。運転席には、あなたの帽子。",
        },
      ],
    })),
  ],
};
