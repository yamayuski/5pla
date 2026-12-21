import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「城跡ナイトツアーの石垣」の演出データ。
 * ゾーン z1/z2、井戸 well の interact、人影 samurai / guide、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "joseki-tour-11s3",
  title: "城跡ナイトツアーの石垣",
  intro: [
    "城跡の夜間ガイドツアーの途中。",
    "石垣の影が、月明かりに、長く、伸びている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "footsteps", at: "player", volume: 0.3 },
        { type: "subtitle", text: "城跡の夜間ガイドツアー。トイレに立つ間に、一行とはぐれた。順路の看板を頼りに、追いかける。", duration: 5 },
        { type: "objective", text: "順路を進む" },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.5 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "看板は「大手門跡」。……さっき通った場所に、同じ名前の看板が、もう一つ。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "well", label: "井戸をのぞく", maxDistance: 3 },
      requires: ["z1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "well" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の底から、ツアー参加者の笑い声。一行は、もう、ここを通ったはずなのに。", duration: 5 },
        { type: "objective", text: "先へ進む" },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "samurai", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石垣の上に、鎧の人影。月を背に、こちらを、見下ろしている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "samurai", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "samurai", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z2",
      when: { type: "zone", center: [0, 0, 16], radius: 2.5 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "lights", group: "ruins", on: false },
        { type: "subtitle", text: "看板が「不開門跡」に変わった。開かずの門。背後の灯りが、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "guide", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "先の曲がり角に、赤い旗のガイド。「こちらです」。旗を持つ手に、指が、六本ある。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guide", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guide", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "ruins", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "石垣が、ずしりと、低く鳴った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ruins", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guide", visible: true },
        { type: "move", target: "guide", to: [0, 0, 12], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guide", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guide" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guide" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "城跡ナイトツアーの石垣",
          text: "「お客様、全員、お揃いです」\n翌朝、ツアーの参加者名簿に、あなたの名前が、三百年前の日付で、記されていた。",
        },
      ],
    })),
  ],
};
