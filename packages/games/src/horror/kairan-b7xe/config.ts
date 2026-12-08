import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回覧板」の演出データ。
 * 街灯 group street、最後の家の灯り group last、表札 h1〜h6（interact）、人影 nb1 / nb2 / last-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kairan-b7xe",
  title: "回覧板",
  intro: [
    "町内会の当番で、回覧板を届けて回る。五軒目まで届けて、最後はもう一軒。",
    "夜の住宅街は、思ったより静かだ。",
  ],
  spawn: { position: [0, 1.6, 0.4], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.03, 0.05], density: 0.014 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "町内会の当番。回覧板を、五軒に届けて、最後の家に渡して、終わり。", duration: 5 },
        { type: "objective", text: "表札を確かめながら、順に回覧板を届ける" },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "h1", label: "回覧板を入れる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "チャイムを押す。出てこない。郵便受けに入れた。奥で、床の軋む音。", duration: 5 },
      ],
    },
    {
      id: "d2",
      when: { type: "interact", target: "h2", label: "回覧板を入れる", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "郵便受けに入れた瞬間、カサ、と内側から引かれた。", duration: 5 },
        { type: "visible", target: "nb1", visible: true },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "d3",
      when: { type: "interact", target: "h3", label: "回覧板を入れる", maxDistance: 3 },
      requires: ["d2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "郵便受けに既に、同じ回覧板が入っている。……さっき、自分が届けたはずの。", duration: 5 },
        { type: "lights", group: "street", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "d4",
      when: { type: "interact", target: "h4", label: "回覧板を入れる", maxDistance: 3 },
      requires: ["d3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "玄関の灯りが、こちらを見るように、ひとりでに点いた。", duration: 5 },
        { type: "visible", target: "nb2", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "d5",
      when: { type: "interact", target: "h5", label: "回覧板を入れる", maxDistance: 3 },
      requires: ["d4"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "最後の五軒目。郵便受けの中から、小さな声。「つぎは、あなたの番」", duration: 5 },
        { type: "lights", group: "street", on: false },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "最後の家（あなたの表札）へ" },
      ],
    },
    {
      id: "nb1-gone",
      when: { type: "lookAway", target: "nb1", minAngleDeg: 65 },
      requires: ["d3"],
      actions: [
        { type: "visible", target: "nb1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 150 },
      unless: ["d3"],
      actions: [
        { type: "subtitle", text: "遠くで、犬が吠えている。……それきり、虫の声も止んだ。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "last-lit",
      when: { type: "time", at: 215 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "last", on: true },
        { type: "visible", target: "last-fig", visible: true },
        { type: "sound", sound: "whisper", at: { node: "last-fig" }, volume: 0.6 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後の家の玄関灯が点いた。郵便受けの前に、立っている人がいる。", duration: 5 },
        { type: "face", target: "last-fig" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "last-fig", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["last-lit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "last-fig" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 324 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "last-fig" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回覧板",
          text: "翌朝、町内会の回覧板は、六軒目に回ったまま、戻ってこなかった。\n五軒目から先の家は、地図に、載っていない。",
        },
      ],
    })),
  ],
};
