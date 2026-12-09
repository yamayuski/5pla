import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鶏舎の見回り」の演出データ。
 * 照明 group barn、換気扇 fan、人影 farmer / back、扉 office-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yokei-qzc0",
  title: "鶏舎の見回り",
  intro: [
    "夜の養鶏場。第三鶏舎を、一人で見回る。",
    "千羽の鶏が、通路の両側で眠っている。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.016 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "sound", sound: "rattle", at: "player", volume: 0.2 },
        { type: "subtitle", text: "千羽の鶏の寝息のようなざわめき。第三鶏舎の見回りだ。", duration: 5 },
        { type: "objective", text: "鶏舎の奥の事務所まで、通路を歩く" },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "counter", label: "産卵数を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "本日の産卵数、０。千羽いるのに。", duration: 5 },
      ],
    },
    {
      id: "quiet1",
      when: { type: "zone", center: [0, 1.5, 8], radius: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "drone", level: 0.15 },
        { type: "subtitle", text: "ざわめきが、ぴたりと止んだ。換気扇の音だけが回っている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "voice",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fan" }, volume: 0.5 },
        { type: "subtitle", text: "「……おかえり」。ケージの奥から、人間の声。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "farmer",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "farmer", visible: true },
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "subtitle", text: "通路の奥に、作業着の人が背を向けて立っている。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "farmer-move",
      when: { type: "lookAway", target: "farmer", minAngleDeg: 65 },
      requires: ["farmer"],
      actions: [
        { type: "move", target: "farmer", to: [0, 0, 15], duration: 6 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "light",
      when: { type: "zone", center: [0, 1.5, 16], radius: 3 },
      actions: [
        { type: "lights", group: "barn", on: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.02, duration: 1.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "明かりが落ちた。千羽の鶏が、いっせいに、羽ばたく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "light-on",
      when: { type: "after", trigger: "light", delay: 4 },
      actions: [
        { type: "lights", group: "barn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "back", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "背後の通路にも、人影が一つ。……前にも、後ろにも。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
      ],
    },
    {
      id: "back-gone",
      when: { type: "lookAway", target: "back", minAngleDeg: 65 },
      requires: ["light-on"],
      actions: [
        { type: "visible", target: "back", visible: false },
        { type: "door", door: "office-door", state: "unlock" },
        { type: "sound", sound: "creak", at: { node: "office-door" }, volume: 0.6 },
        { type: "subtitle", text: "奥の事務所の扉の鍵が、外れる音。", duration: 4 },
      ],
    },
    {
      id: "office",
      when: { type: "interact", target: "tag", label: "事務所の扉を開ける", maxDistance: 3 },
      requires: ["back-gone"],
      unless: SCARES,
      actions: [
        { type: "door", door: "office-door", state: "open" },
        { type: "visible", target: "farmer", visible: true },
        { type: "move", target: "farmer", to: [0, 0, 28], duration: 1.0 },
        { type: "sound", sound: "rattle", at: { node: "office-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉の向こうに、鶏の羽でできたような、人影。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 250 },
      unless: ["office", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "office-door", state: "unlock" },
        { type: "door", door: "office-door", state: "open" },
        { type: "visible", target: "farmer", visible: true },
        { type: "move", target: "farmer", to: [0, 0, 27], duration: 1.5 },
        { type: "sound", sound: "rattle", at: { node: "office-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "farmer", maxAngleDeg: 25, maxDistance: 16 },
      requiresAny: ["office", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鶏舎の見回り",
          text: "翌朝の卵の出荷数は、千個ちょうどだった。\n一羽も、鶏が減っていなかった。ただ、鶏舎の奥の事務所の鍵は、内側からかけられていた。",
        },
      ],
    })),
  ],
};
