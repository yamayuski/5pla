import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ノック」の演出データ。
 * 個室の札 stall-1〜4（調べる＝ノックする）と戸 stall-door-1〜4、3番の中の stall-fig と灯り group s3、
 * 入口 toilet-door、灯り group toilet、洗面台 basin。フック：tapRun。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const knock = (n: number, text: string, acts: Array<Record<string, unknown>> = []) => ({
  id: `knock-${n}`,
  when: { type: "interact" as const, target: `stall-${n}`, label: "ノックする", maxDistance: 2.4 },
  unless: SCARES,
  actions: [
    { type: "sound" as const, sound: "knock" as const, at: { node: `stall-${n}` }, volume: 0.6 },
    ...(acts as never[]),
    { type: "subtitle" as const, text, duration: 5 },
  ],
});

export const config: HorrorConfig = {
  slug: "rest-area-toilet-p6ez",
  title: "ノック",
  intro: [
    "深夜の高速道路のサービスエリア。仮眠前に、屋外のトイレに寄った。",
    "貼り紙に「ノックが返ってきた個室は、開けないでください」。個室は四つ。誰の車も見えなかったのに。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.03, 0.035, 0.035], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.9, 1, 0.95] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 9, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "蛍光灯の羽音と、蛇口から落ちる水の音。個室の戸は、四つとも閉まっている。", duration: 5 },
        { type: "objective", text: "個室が空いているか、ノックして確かめる（E）" },
      ],
    },
    knock(1, "返事はない。戸の下の隙間に、足はない。", [{ type: "heartbeat", bpm: 70 }]),
    knock(2, "返事はない。ただ、中でペーパーを引き出す乾いた音がした。"),
    knock(3, "コン、コン、コン。中から、ちょうど三回、返ってきた。貼り紙を思い出す。", [{ type: "sound", sound: "knock", at: { node: "stall-door-3" }, volume: 0.9 }, { type: "heartbeat", bpm: 100 }]),
    knock(4, "返事はない。……戸の下の隙間から、水が少しずつ流れてくる。"),
    // ---- 小さな異変 ----
    {
      id: "knock-from-3",
      when: { type: "time", at: 50 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "stall-door-3" }, volume: 0.8 },
        { type: "subtitle", text: "3番の中から、コン、コン、と内側からのノック。使用中の札はない。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "taps",
      when: { type: "time", at: 105 },
      actions: [
        { type: "custom", name: "tapRun" },
        { type: "subtitle", text: "洗面台の蛇口が、ぜんぶ一斉に流れ出した。鏡の中には、自分しか映っていない。", duration: 5 },
        { type: "drone", level: 0.15 },
      ],
    },
    {
      id: "doors-rattle",
      when: { type: "time", at: 150 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stall-door-1" }, volume: 0.7 },
        { type: "sound", sound: "rattle", at: { node: "stall-door-2" }, volume: 0.7 },
        { type: "sound", sound: "rattle", at: { node: "stall-door-4" }, volume: 0.7 },
        { type: "lights", group: "toilet", on: false },
        { type: "subtitle", text: "停電。四つの戸が一斉にがたがたと揺れ、すぐに静かになった。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    { id: "toilet-on", when: { type: "after", trigger: "doors-rattle", delay: 3 }, actions: [{ type: "lights", group: "toilet", on: true }, { type: "flicker", duration: 1 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "toilet-door", state: "slam" },
        { type: "door", door: "toilet-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "toilet", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "入口の戸が閉まって、鍵がかかる音。灯りがすべて落ちた。3番の戸の隙間から、赤い光。", duration: 6 },
        { type: "lights", group: "s3", on: true },
      ],
    },
    {
      id: "s3-open",
      when: { type: "after", trigger: "lock", delay: 12 },
      actions: [
        { type: "door", door: "stall-door-3", state: "open" },
        { type: "visible", target: "stall-fig", visible: true },
        { type: "sound", sound: "creak", at: { node: "stall-door-3" }, volume: 0.9 },
        { type: "sound", sound: "breath", at: { node: "stall-fig" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "3番の戸が、ゆっくりと内側から開く。便器の前に、髪の長い誰かが立っている。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "stall-fig", maxAngleDeg: 22, maxDistance: 9 },
      requires: ["s3-open"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "stall-fig" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "stall-fig", visible: true }, { type: "jumpscare", figure: "stall-fig" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ノック",
          text: "翌朝、清掃員が見つけたのは、内側から鍵のかかった3番の個室と、その前に脱いだまま揃えられた靴だけだった。\n戸を叩くと、中から三回、ノックが返ってきたという。",
        },
      ],
    })),
  ],
};
