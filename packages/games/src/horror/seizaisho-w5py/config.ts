import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製材所の丸太」の演出データ。
 * 丸太 logs-1/3 と帯のこ saw の interact 連鎖、人影 sawyer / stack、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seizaisho-w5py",
  title: "製材所の丸太",
  intro: [
    "山の製材所。台風の夜、屋根を打つ雨音。",
    "入荷した丸太の本数を確認する。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "山の製材所。台風の夜に、丸太の本数を確認しに来た。", duration: 5 },
        { type: "objective", text: "丸太を数える" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "logs-1", label: "丸太を数える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "logs-1" }, volume: 0.5 },
        { type: "subtitle", text: "十二本のはず。数えると、十三本。切り口に、指の跡のような渦。", duration: 5 },
        { type: "objective", text: "帯のこを確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "saw",
      when: { type: "interact", target: "saw", label: "帯のこを確かめる", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saw" }, volume: 0.8 },
        { type: "subtitle", text: "スイッチは切れている。それなのに、刃が、ゆっくり回っている。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "sawyer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "帯のこの陰に、作業着の人影。腕が、片方ない。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "sawyer", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "sawyer", visible: false },
        { type: "sound", sound: "rattle", at: { node: "saw" }, volume: 0.9 },
        { type: "subtitle", text: "刃の音が、背後で止まった。", duration: 5 },
      ],
    },
    {
      id: "l2",
      when: { type: "interact", target: "logs-3", label: "もう一度数える", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "logs-3" }, volume: 0.5 },
        { type: "subtitle", text: "十四本。切り口の指紋は、あなたの指と同じ渦。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "lights", group: "mill", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "帯のこが、一斉に、全速で回り出した。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mill", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "stack", visible: true },
        { type: "move", target: "stack", to: [-1.5, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stack", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stack" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stack" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製材所の丸太",
          text: "「一本、足りないな」\n翌朝、入荷帳の丸太は十二本のまま。\nただ、切り口の一つに、まだ新しい指の跡が、濡れて光っていた。",
        },
      ],
    })),
  ],
};
