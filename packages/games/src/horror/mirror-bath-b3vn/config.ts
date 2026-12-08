import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鏡」の演出データ。
 * 脱衣所の灯り group wash、浴室の灯り group bath、洗面台 basin（調べる）、鏡 mirror / mirror-b（ひび）、
 * 鏡の向こう側に立つ reflection、浴槽 tub-water(-b)、戸 w-door / bath-door、浴室の bath-fig。フック：tubDrain / mirrorCrack。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mirror-bath-b3vn",
  title: "鏡",
  intro: [
    "祖母の家に泊まった夜。風呂に入る前に、脱衣所の洗面台で顔を洗う。",
    "壁の貼り紙には「鏡は見すぎない」。……見すぎると、どうなるのだろう。",
  ],
  spawn: { position: [-0.4, 1.6, 0.9], lookAt: [1.2, 1.4, 1.5] },
  fog: { color: [0.03, 0.035, 0.035], density: 0.03 },
  ambient: { intensity: 0.1, color: [1, 0.92, 0.8] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 50, range: 7, color: [1, 0.97, 0.9] },
  walkSpeed: 0.055,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "古い蛍光灯のうなり。鏡の中には、疲れた自分の顔。", duration: 5 },
        { type: "objective", text: "洗面台で顔を洗う（E）" },
      ],
    },
    {
      id: "wash",
      when: { type: "interact", target: "basin", label: "顔を洗う", maxDistance: 2.2 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "basin" }, volume: 0.7 },
        { type: "subtitle", text: "顔を上げると、鏡の中の自分が、一拍遅れて顔を上げた。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "wash-auto",
      when: { type: "time", at: 35 },
      unless: ["wash"],
      actions: [{ type: "subtitle", text: "鏡の中の自分が、先に瞬きをした。", duration: 4 }, { type: "heartbeat", bpm: 76 }],
    },
    // ---- 小さな異変 ----
    {
      id: "refl-show",
      when: { type: "time", at: 60 },
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "visible", target: "reflection", visible: true },
        { type: "subtitle", text: "鏡の奥に、自分ではない誰かが立っている。こちらを向いて、同じ姿勢で。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "refl-seen",
      when: { type: "look", target: "reflection", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["refl-show"],
      actions: [{ type: "sound", sound: "breath", at: { node: "reflection" }, volume: 0.5 }],
    },
    {
      id: "refl-near",
      when: { type: "lookAway", target: "reflection", minAngleDeg: 60 },
      requires: ["refl-seen"],
      actions: [
        { type: "move", target: "reflection", to: [1.62, 0, 1.5], duration: 0.3 },
        { type: "sound", sound: "thud", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の向こうの人が、ガラスのすぐ裏まで来ている。", duration: 4 },
      ],
    },
    {
      id: "tub-drain",
      when: { type: "time", at: 115 },
      actions: [
        { type: "custom", name: "tubDrain" },
        { type: "subtitle", text: "浴室から、ごぼ、ごぼ、と排水の音。湯の表示が「3℃」に下がっている。", duration: 6 },
        { type: "drone", level: 0.15 },
      ],
    },
    {
      id: "bath-light",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "bath", on: false },
        { type: "door", door: "bath-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "bath-door" }, volume: 0.7 },
        { type: "subtitle", text: "浴室の灯りが消え、戸がすうっと開いた。中から湯気が流れ出る。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 195 },
      actions: [
        { type: "door", door: "w-door", state: "slam" },
        { type: "door", door: "w-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "w-door" }, volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "wash", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.08, duration: 5 },
        { type: "custom", name: "mirrorCrack" },
        { type: "visible", target: "mirror", visible: false },
        { type: "visible", target: "reflection", visible: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "戸が閉まって鍵がかかった。灯りが落ちる。鏡に、ひびが入った。……鏡の中の人が、いない。", duration: 7 },
      ],
    },
    {
      id: "bath-show",
      when: { type: "after", trigger: "lock", delay: 8 },
      actions: [
        { type: "visible", target: "bath-fig", visible: true },
        { type: "sound", sound: "drip", at: { node: "bath-fig" }, volume: 0.9 },
        { type: "sound", sound: "breath", at: { node: "bath-fig" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "浴槽の縁に、濡れた髪の人が腰かけている。さっきの鏡の中の人だ。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "bath-fig", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["bath-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "bath-fig" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "bath-fig", visible: true }, { type: "jumpscare", figure: "bath-fig" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鏡",
          text: "翌朝、祖母は割れた鏡の前で言った。「あの子は、昔から鏡の中にいてね」\nその日から、家の鏡のどれを覗いても、こちらの動きが少しだけ遅れて見える。",
        },
      ],
    })),
  ],
};
