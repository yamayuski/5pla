import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「棚田の水番」の演出データ。
 * 水口 mizu-a/b/c の interact 連鎖、人影 scoop / shade、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tanada-mizuban-uedi",
  title: "棚田の水番",
  intro: [
    "夜の棚田の畦道。",
    "水を張った田に、月が揺れている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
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
        { type: "subtitle", text: "棚田の水番。夜通し、水口を順番に開け閉めして、水を回す。", duration: 5 },
        { type: "objective", text: "一番上の水口を開ける" },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "mizu-a", label: "水口を開ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mizu-a" }, volume: 0.6 },
        { type: "subtitle", text: "水が下の田へ流れる。水面に、月が映る。……月が、二つ。", duration: 5 },
        { type: "objective", text: "次の水口へ" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "m2",
      when: { type: "interact", target: "mizu-b", label: "次の水口を開ける", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mizu-b" }, volume: 0.6 },
        { type: "subtitle", text: "水の音が、途中で、人の息づかいに変わる。下の田の月が、三つになった。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "scoop", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "下の田に、人影。両手で、水を、すくっている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "scoop", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "scoop", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "m3",
      when: { type: "interact", target: "mizu-c", label: "最後の水口を開ける", maxDistance: 3 },
      requires: ["m2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mizu-c" }, volume: 0.7 },
        { type: "subtitle", text: "水が、逆に、あなたの足元へ、のぼってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "h1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "shade", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "畦の暗がりに、笠をかぶった人影。田の水面に、映っていない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "h1-gone",
      when: { type: "lookAway", target: "shade", minAngleDeg: 70 },
      requires: ["h1"],
      actions: [
        { type: "visible", target: "shade", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "terrace", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水の音が、全部、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "terrace", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shade", visible: true },
        { type: "move", target: "shade", to: [-2.5, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "棚田の水番",
          text: "「水は、もう、足りています」\n翌朝、棚田の水利台帳には、水番の欄に、あなたの名前が、昔の日付で記されていた。",
        },
      ],
    })),
  ],
};
