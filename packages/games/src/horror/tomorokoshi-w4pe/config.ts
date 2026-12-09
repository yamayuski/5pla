import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「トウモロコシ迷路」の演出データ。
 * 畑の灯り group field、出口の灯り group exit、道標 mark1〜4（interact）、人影 w1〜w3 / scare。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tomorokoshi-w4pe",
  title: "トウモロコシ迷路",
  intro: [
    "秋祭りの翌晩。トウモロコシ迷路の中を、見回りしている。",
    "出口の看板まで、あと二百メートル。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 10] },
  fog: { color: [0.04, 0.05, 0.03], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.3 },
        { type: "subtitle", text: "秋祭りの翌晩、片付けのために、トウモロコシ迷路の中を見回る。", duration: 5 },
        { type: "objective", text: "迷路を進んで出口まで行く" },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "mark1", label: "道標を見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.3 },
        { type: "subtitle", text: "道標：出口まで、あと150m。……茎の向こうで、同じ音が、すこし遅れて聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "m2",
      when: { type: "interact", target: "mark2", label: "道標を見る", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "道標：あと100m。茎が、ざわり、と揺れた。風は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "茎の隙間に、人の形が立っている。かかしだろうか。……昨日は、無かった。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "visible", target: "w2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "かかしの位置が、変わっている。", duration: 5 },
      ],
    },
    {
      id: "m3",
      when: { type: "interact", target: "mark3", label: "道標を見る", maxDistance: 3 },
      requires: ["m2"],
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "道標：あと100m。……さっきと、同じ表示。さっきの道標と、同じ柱の傷が、ある。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "field", on: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.9 },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "風が出た。茎が、ざわざわと、一斉に、鳴る。灯りが、落ちた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 112 },
        { type: "objective", text: "出口の灯りへ向かう" },
      ],
    },
    {
      id: "m4",
      when: { type: "interact", target: "mark4", label: "道標を見る", maxDistance: 3 },
      requiresAny: ["m3", "dark"],
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.6 },
        { type: "visible", target: "w3", visible: true },
        { type: "face", target: "w3" },
        { type: "subtitle", text: "道標：あと150m。……増えている。茎の隙間の人影が、全員、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 124 },
      ],
    },
    {
      id: "exit",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "exit", on: true },
        { type: "visible", target: "w3", visible: false },
        { type: "visible", target: "scare", visible: true },
        { type: "face", target: "scare" },
        { type: "sound", sound: "whisper", at: { node: "scare" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "出口の灯りが点いた。看板の前に、かかしが、立っている。……顔だけが、人のものだ。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "scare", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["exit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "scare" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "scare" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "トウモロコシ迷路",
          text: "翌朝、迷路の出口の看板の前に、麦わら帽子とかかしの服だけが、きちんと、畳まれていた。\n畑のかかしは、昨日より、一体、多かった。",
        },
      ],
    })),
  ],
};
