import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「止めた目覚まし」の演出データ。
 * 照明 group bed/living、時計 clock-1〜6 / bedside、人影 shade / tall、扉 mid-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mezamashi-oxf7",
  title: "止めた目覚まし",
  intro: [
    "午前二時。目覚ましの音で、目が覚めた。",
    "セットした覚えのない時計が、部屋のあちこちで鳴っている。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "午前二時。目覚ましが、ひとつ、鳴った。……セットしたのは、朝六時のはず。", duration: 5 },
        { type: "objective", text: "目覚まし時計を止めて回る（E）" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "clock-1", label: "止める", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock-1" }, volume: 0.3 },
        { type: "subtitle", text: "止めた。静かになる。……居間の方で、別の音。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "c4",
      when: { type: "interact", target: "clock-4", label: "止める", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock-4" }, volume: 0.3 },
        { type: "subtitle", text: "止めた。今度は、寝室の背後で鳴りはじめた。", duration: 4 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "clock-2", label: "止める", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock-2" }, volume: 0.3 },
        { type: "subtitle", text: "止めた。全部、午前二時ちょうど。みんな、同じ秒を指している。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "shade",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "shade", visible: true },
        { type: "subtitle", text: "窓際に、人影がある。カーテンの陰に、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "shade-gone",
      when: { type: "lookAway", target: "shade", minAngleDeg: 65 },
      requires: ["shade"],
      actions: [
        { type: "visible", target: "shade", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "clock-3", label: "止める", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock-3" }, volume: 0.3 },
        { type: "subtitle", text: "止めた。止めたはずの時計が、また鳴る。数が、減らない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "bed", on: false },
        { type: "lights", group: "living", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "すべての時計が、同時に鳴り出した。部屋の電気が、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "bed", on: true },
        { type: "lights", group: "living", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tall", visible: true },
        { type: "subtitle", text: "居間のソファの横に、背の高い人。……時計の音が、ぴたりと止む。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "枕元の時計を確かめる" },
      ],
    },
    {
      id: "bedside",
      when: { type: "interact", target: "bedside", label: "枕元の時計を止める", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bedside" }, volume: 0.9 },
        { type: "move", target: "tall", to: [0, 0, 3.5], duration: 0.6 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "カチ、と止まった瞬間、背後で、同じ音がした。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["bedside", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "tall", to: [0, 0, 3.5], duration: 1.5 },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tall", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["bedside", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "止めた目覚まし",
          text: "朝六時、目覚ましは、一つも鳴らなかった。\n六つの時計は、午前二時で止まっていた。枕元の時計だけが、あなたの寝息に合わせて、秒を刻んでいた。",
        },
      ],
    })),
  ],
};
