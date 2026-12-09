import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「竿先の鈴」の演出データ。
 * 竿 rod-1〜3 の鈴と interact、クーラー cooler、人影 angler / drowned、柵 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuri-suzu-4vif",
  title: "竿先の鈴",
  intro: [
    "真夜中の防波堤。常夜灯の下に、竿を三本並べる。",
    "アタリを待つ。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.04, 0.07], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜釣り。三本の竿に鈴をつけ、アタリを待つ。", duration: 5 },
        { type: "objective", text: "竿の鈴を聞く" },
      ],
    },
    {
      id: "bell1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "sound", sound: "bell", at: { node: "rod-1" }, volume: 0.7 },
        { type: "subtitle", text: "一本目の鈴。竿先が、水の中へ引かれている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "rod1",
      when: { type: "interact", target: "rod-1", label: "竿を上げる", maxDistance: 3 },
      requires: ["bell1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rod-1" }, volume: 0.6 },
        { type: "subtitle", text: "針の先には、濡れた髪の毛が絡みついていた。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "angler",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "angler", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "いつの間にか、隣に釣り人。背を向けて、ずっと水面を見ている。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "angler-gone",
      when: { type: "lookAway", target: "angler", minAngleDeg: 70 },
      requires: ["angler"],
      actions: [
        { type: "visible", target: "angler", visible: false },
        { type: "sound", sound: "bell", at: { node: "rod-2" }, volume: 0.7 },
        { type: "subtitle", text: "二本目と三本目の鈴が、同時に鳴った。", duration: 5 },
      ],
    },
    {
      id: "cooler",
      when: { type: "interact", target: "cooler", label: "クーラーを開ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "氷の上に、魚はいない。濡れた靴が、片方だけ。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "pier", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "堤防のへりから、水の滴る音が這い上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pier", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "drowned", visible: true },
        { type: "move", target: "drowned", to: [0.5, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "drowned", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "drowned" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "drowned" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "竿先の鈴",
          text: "「やっと、釣れた」\n翌朝、防波堤には三本の竿と空のクーラーだけが残っていた。\n竿の先の鈴は、まだ小さく揺れていた。",
        },
      ],
    })),
  ],
};
