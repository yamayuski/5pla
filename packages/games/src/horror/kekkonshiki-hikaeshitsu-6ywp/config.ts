import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「結婚式場の新婦控室」の演出データ。
 * interact 連鎖、zone 発火、人影 shinpu / shinpu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kekkonshiki-hikaeshitsu-6ywp",
  title: "結婚式場の新婦控室",
  intro: [
    "夜の式場。",
    "遠くで、オルガンの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "挙式前夜の式場。翌日の準備を、点検する。", duration: 5 },
        { type: "objective", text: "鏡台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyodai", label: "鏡台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kyodai" }, volume: 0.6 },
        { type: "subtitle", text: "鏡台の鏡に、ベール姿の自分。振り返ると、誰もいない。鏡の中の自分だけ、笑っている。", duration: 5 },
        { type: "objective", text: "トルソーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "torso", label: "トルソーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "torso" }, volume: 0.6 },
        { type: "subtitle", text: "トルソーのドレスの裾が、濡れている。泥の足跡が、鏡台へ続く。", duration: 5 },
        { type: "objective", text: "席次表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sekiji", label: "席次表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekiji" }, volume: 0.6 },
        { type: "subtitle", text: "席次表の新郎の名前だけ、全部、黒く塗り潰されている。あなたの席が、最前列。", duration: 5 },
        { type: "objective", text: "ブーケを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bouquet", label: "ブーケを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bouquet" }, volume: 0.6 },
        { type: "subtitle", text: "ブーケの花が、全て、枯れている。リボンに、「ずっと、待ってた」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥で、ヒールの音が、一歩、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinpu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、純白のドレスの人影。ベールの下の顔は、見えない。ブーケを、胸に抱いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinpu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinpu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinpu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベールが、はらり、と落ちる。顔のない新婦が、裾を引きずり、全力で、駆け寄ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinpu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinpu2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "チャペルの鐘が、鳴り始める。式場の扉が、外から、順に閉ざされる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinpu2", visible: true },
        { type: "move", target: "shinpu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinpu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "結婚式場の新婦控室",
          text: "「誓います」\n翌朝、式場のチャペルに、花婿の席だけが、ひとつ、余分に置かれていた。",
        },
      ],
    })),
  ],
};
