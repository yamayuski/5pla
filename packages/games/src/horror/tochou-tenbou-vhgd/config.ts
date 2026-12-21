import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「都庁舎の展望室の閉館」の演出データ。
 * interact 連鎖、zone 発火、人影 keibi / keibi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tochou-tenbou-vhgd",
  title: "都庁舎の展望室の閉館",
  intro: [
    "閉館後の高層庁舎の展望室。",
    "遠くで、エレベーターの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "閉館時刻の展望室。双眼鏡を、回収する。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sougankyou", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sougankyou" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡を覗く。拡大された窓の中に、こちらを、覗き返す、双眼鏡。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mado8", label: "窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado8" }, volume: 0.6 },
        { type: "subtitle", text: "窓に映るあなたの背後に、人影が、一つ、増えている。", duration: 5 },
        { type: "objective", text: "案内パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel2", label: "案内パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "panel2" }, volume: 0.6 },
        { type: "subtitle", text: "案内パネルの「本日の眺望」。「この階　先着　一名」。", duration: 5 },
        { type: "objective", text: "お土産コーナーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "omiyage", label: "お土産コーナーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "omiyage" }, volume: 0.6 },
        { type: "subtitle", text: "お土産コーナーの絵葉書の全てに、同じ展望室。窓際に、あなたの背中。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "館内放送が、途切れる。夜景の灯りが、ひとつ、また、ひとつ、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "keibi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際に、警備員の制服の人。窓の外の夜景に向かって、ずっと、敬礼している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "keibi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "keibi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "keibi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外の街の灯りが、全て、消える。ガラスに、無数の人の顔が、映る。窓の中の顔が、一斉に、振り返る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "keibi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "keibi2", visible: false },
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
        { type: "lights", group: "tt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "館内の全ての照明が、一斉に、落ちる。窓の外にも、灯りは、ない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "keibi2", visible: true },
        { type: "move", target: "keibi2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keibi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keibi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keibi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "都庁舎の展望室の閉館",
          text: "「閉館の時間です」\n翌朝、展望室の双眼鏡が全て、あなたの立っていた場所を、向いて並んでいた。窓の外の景色は、昨日と、まったく、違っていた。",
        },
      ],
    })),
  ],
};
