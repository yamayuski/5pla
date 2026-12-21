import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「釣り堀の貸し竿」の演出データ。
 * 竿 rod / バケツ bucket の interact 連鎖、人影 angler / diver、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribori-yoru-0gyg",
  title: "釣り堀の貸し竿",
  intro: [
    "深夜営業の釣り堀。",
    "水面に、街灯の光が、揺れている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.04, 0.06, 0.07], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜営業の釣り堀。貸し竿を一本借りて、釣り座に着く。", duration: 5 },
        { type: "objective", text: "竿を垂らす" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "rod", label: "竿を垂らす", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rod" }, volume: 0.5 },
        { type: "subtitle", text: "引きが来た。上がってきたのは、片方だけの、見覚えのある靴。", duration: 5 },
        { type: "objective", text: "バケツに入れる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bucket", label: "バケツに入れる", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bucket" }, volume: 0.5 },
        { type: "subtitle", text: "バケツの中には、自分の家の鍵が、もう入っていた。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "angler", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "対岸に、釣り人。ずっと、こちらに、竿を向けている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "angler", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "angler", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "rod", label: "もう一度、竿を垂らす", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rod" }, volume: 0.7 },
        { type: "subtitle", text: "重い。ずるずると、引かれる。糸の先から、自分の名前を呼ぶ声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "diver", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "池の中央に、頭だけが出ている。水面に、波紋がない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "diver", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "diver", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "pondside", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "釣り堀の照明が、落ちた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pondside", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "diver", visible: true },
        { type: "move", target: "diver", to: [0, 0, 5], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "diver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "釣り堀の貸し竿",
          text: "水が、ざばりと、上がった。\n翌朝、釣り堀の貸し竿の台帳には、返却されていない竿が、一本あった。借り主の欄は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
