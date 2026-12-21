import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貯木場の丸太」の演出データ。
 * interact 連鎖、zone 発火、人影 shiroi-maruta / shiroi-maruta2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chomokujo-maruta-9exs",
  title: "貯木場の丸太",
  intro: [
    "夜の貯木場。",
    "水面を、何かが、擦る音。",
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
        { type: "subtitle", text: "夜の貯木場。丸太の数を、確かめる。", duration: 5 },
        { type: "objective", text: "検尺台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenjaku", label: "検尺台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kenjaku" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の総数が、三百一本から、三百二本に、書き換わっている。インクは、まだ、濡れている。", duration: 5 },
        { type: "objective", text: "丸太棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "maruta", label: "丸太棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "maruta" }, volume: 0.6 },
        { type: "subtitle", text: "検尺台の物差しに、爪の跡。目盛りが、人の背丈で、止まっている。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daicho2", label: "台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daicho2" }, volume: 0.6 },
        { type: "subtitle", text: "船着き札が、一枚、増えている。書かれた名前は、あなた。", duration: 5 },
        { type: "objective", text: "船着き札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fuda", label: "船着き札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "小屋の外で、丸太を、引きずる音。水から、上がってくる。", duration: 5 },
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
        { type: "subtitle", text: "水面で、丸太同士が、ぶつかる、鈍い音。一本だけ、リズムが、違う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shiroi-maruta", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、水面に浮く、皮のない白い丸太。よく見ると、手足の、形をしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shiroi-maruta", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shiroi-maruta", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shiroi-maruta2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水面の丸太が、一斉に、こちらへ、流れ寄る。白い丸太が、戸板を、突き破る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shiroi-maruta2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shiroi-maruta2", visible: false },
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
        { type: "lights", group: "cm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、重い何かに、押さえられる。窓の外に、白い丸太が、立てかけられていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shiroi-maruta2", visible: true },
        { type: "move", target: "shiroi-maruta2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shiroi-maruta2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiroi-maruta2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiroi-maruta2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貯木場の丸太",
          text: "「ひとり、たりない」\n翌朝、貯木場の丸太の総数は、一本多かった。皮を剥かれた、白い丸太が、一本。",
        },
      ],
    })),
  ],
};
