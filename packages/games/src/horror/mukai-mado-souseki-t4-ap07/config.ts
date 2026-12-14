import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「向かいの窓の私」の演出データ。
 * interact 連鎖、zone 発火、人影 mm-hito / mm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mukai-mado-souseki-t4-ap07",
  title: "向かいの窓の私",
  intro: [
    "夜のマンション。",
    "遠くで、エレベーターの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜の自室。カーテンの隙間から、向かいの窓を、見る。", duration: 5 },
        { type: "objective", text: "窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "向かいのランプが、こちらと、同じ位置。ランプの傘に、人の顔の、影。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sougan", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "向かいのカレンダー。今日に、赤い丸。こちらの、カレンダーにも、丸が、ついている。", duration: 5 },
        { type: "objective", text: "テーブルランプを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lamp2", label: "テーブルランプを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lamp2" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡を覗く。向かいの人影が、あなたを、見ている。その背後に、さらに、もうひとり。", duration: 5 },
        { type: "objective", text: "カレンダーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "cal", label: "カレンダーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "cal" }, volume: 0.6 },
        { type: "subtitle", text: "向かいの人影が、玄関のドアを、指さす。こちらの玄関で、鍵の、回る音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "向かいの部屋の人影が、手を、振る。あなたは、振っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の向こうの、向かいの窓。人影が、あなたの動きを、一拍遅れて、真似ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "向かいの窓が、いきなり、近づく。ガラスが、波打ち、人影が、こちらの部屋に、はみ出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mm-hito2", visible: false },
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
        { type: "lights", group: "mm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関のドアノブが、勝手に回る。向かいの窓の人影が、すべて、玄関の方へ、顔を向ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mm-hito2", visible: true },
        { type: "move", target: "mm-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "向かいの窓の私",
          text: "「やっと、入れ替われた」\n翌朝、向かいの窓に、あなたが立っていた。手を振る、あなた。こちらの部屋の窓には、見知らぬ人影。",
        },
      ],
    })),
  ],
};
