import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「二十四時間精米所」の演出データ。
 * コイン投入口 coin / 米袋 sack の interact、精米機 mill-1/2 の音、人影 farmer / stand、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seimai-goya-34zy",
  title: "二十四時間精米所",
  intro: [
    "国道沿いの無人精米所。外は大雨。",
    "玄米の袋を機械にかける。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "国道沿いの無人精米所。雨宿りのつもりで、玄米の袋を借りた。", duration: 5 },
        { type: "objective", text: "コインを入れる" },
      ],
    },
    {
      id: "coin",
      when: { type: "interact", target: "coin", label: "コインを入れる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mill-1" }, volume: 0.7 },
        { type: "subtitle", text: "精米機が回り出す。投入口の下から、白い米と一緒に、爪のかけらが落ちてきた。", duration: 5 },
        { type: "objective", text: "精米を待つ" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "whisp",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mill-2" }, volume: 0.6 },
        { type: "subtitle", text: "隣の精米機が、動いていないのに唸っている。囁きが混ざっている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "farmer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機械の陰に、作業着の人影。袋を抱えたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "farmer", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "farmer", visible: false },
        { type: "sound", sound: "rattle", at: { node: "mill-2" }, volume: 0.6 },
      ],
    },
    {
      id: "sack",
      when: { type: "interact", target: "sack", label: "米袋を確かめる", maxDistance: 3 },
      requires: ["coin"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "sack" }, volume: 0.5 },
        { type: "subtitle", text: "袋の中は、籾殻と髪の毛。名前の欄に、あなたの名前が書いてある。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "hut", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "二台の精米機が、同時に止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "stand", visible: true },
        { type: "move", target: "stand", to: [0, 0, 5.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stand", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "二十四時間精米所",
          text: "翌朝、精米所の米袋は一つ多く積まれていた。\n袋の中は精米された白米で、一粒ずつ人の歯の形をしていた。",
        },
      ],
    })),
  ],
};
