import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「消防団詰所の半鐘」の演出データ。
 * 半鐘 bell / ポンプ車 truck / ホース hose の interact 連鎖、人影 member / captain、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shobodan-tsume-68mx",
  title: "消防団詰所の半鐘",
  intro: [
    "町の消防団の詰所、夜警の当番。",
    "どこかで、半鐘が、ひとりでに、鳴っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.011 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "町の消防団の詰所。夜警の当番は、あなたひとり。半鐘とポンプ車を、見回る。", duration: 5 },
        { type: "objective", text: "半鐘を確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bell", label: "半鐘を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "bell" }, volume: 0.7 },
        { type: "subtitle", text: "鳴らしていないのに、揺れている。遠くで、もう一つ、同じ音。", duration: 5 },
        { type: "objective", text: "ポンプ車を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "truck", label: "ポンプ車を確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "truck" }, volume: 0.6 },
        { type: "subtitle", text: "エンジンが、温かい。サイレンの赤灯が、一瞬、点いて、消えた。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "member", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "出動の列に、法被の団員。全員、同じ向きで、出動を、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "member", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "member", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hose", label: "ホースを確かめる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hose" }, volume: 0.6 },
        { type: "subtitle", text: "濡れている。煙の匂い。巻かれたホースの内側から、人の咳き込む声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "captain", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ポンプ車の陰に、団長。出動の号令を、無言で、かけている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "captain", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "captain", visible: false },
        { type: "sound", sound: "bell", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "tsume", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 118 },
        { type: "subtitle", text: "半鐘が、一斉に、鳴り響いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tsume", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "captain", visible: true },
        { type: "move", target: "captain", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "captain", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "消防団詰所の半鐘",
          text: "「出動」\n翌朝、消防団の出動記録には、あなたの詰所の住所が、火元として、記載されていた。",
        },
      ],
    })),
  ],
};
