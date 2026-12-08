import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地下三階」の演出データ。
 * 精算機 machine（調べる）、自分の車 mycar（z=3）、出口のシャッター shutter、無人の車 phantom（x=3.5 のレーンを北へ走る）、
 * 降りてくる driver、柱の札 floor-sign / floor-sign-b、灯り group exit / d1 / d2 / d3。フック：headOn / headOff / floorB。
 * 遠くで光る車のヘッドライト（phantom に追従する光）が、近づくたびに大きくなる。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "parking-headlight-dn6c",
  title: "地下三階",
  intro: [
    "駅ビルの地下駐車場。精算機の前で、三日前に停めたはずの自分の車を探す。",
    "出口のシャッターは開いている。精算が済めば、帰れる。",
  ],
  spawn: { position: [-3.5, 1.6, 26.5], lookAt: [-4.5, 1.2, 28.5] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.02 },
  ambient: { intensity: 0.1, color: [1, 0.95, 0.8] },
  flashlight: { enabled: false, intensity: 0.55, angleDeg: 42, range: 14, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "蛍光灯がうなる。広い地下の奥まで、車が並んでいる。", duration: 5 },
        { type: "objective", text: "精算機で料金を払う" },
      ],
    },
    {
      id: "pay",
      when: { type: "interact", target: "machine", label: "精算する", maxDistance: 2.4 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "machine" }, volume: 0.6 },
        { type: "subtitle", text: "「入庫から三日、駐車料金は 0円。お待ちしておりました」", duration: 5 },
        { type: "objective", text: "自分の車へ向かう（南端）" },
      ],
    },
    {
      id: "pay-auto",
      when: { type: "time", at: 40 },
      unless: ["pay"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "machine" }, volume: 0.6 },
        { type: "subtitle", text: "精算機が勝手に鳴った。「駐車料金は 0円。お待ちしておりました」", duration: 5 },
        { type: "objective", text: "自分の車へ向かう（南端）" },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "engine",
      when: { type: "time", at: 75 },
      actions: [
        { type: "sound", sound: "rumble", at: [3.5, 0.5, 1.5], volume: 0.8 },
        { type: "visible", target: "phantom", visible: true },
        { type: "custom", name: "headOn" },
        { type: "subtitle", text: "遠くでエンジンがかかる。南端の暗がりに、ヘッドライトが二つ灯った。", duration: 6 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "creep-1",
      when: { type: "after", trigger: "engine", delay: 12 },
      actions: [{ type: "move", target: "phantom", to: [3.5, 0, 12], duration: 28 }, { type: "sound", sound: "rumble", at: { node: "phantom" }, volume: 0.7 }],
    },
    {
      id: "vanish",
      when: { type: "time", at: 135 },
      actions: [
        { type: "custom", name: "headOff" },
        { type: "visible", target: "phantom", visible: false },
        { type: "custom", name: "floorB" },
        { type: "sound", sound: "thud", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "ライトが消えた。柱の階数札が「B13」に変わっている。", duration: 5 },
      ],
    },
    {
      id: "alarm",
      when: { type: "time", at: 170 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mycar" }, volume: 0.9 },
        { type: "sound", sound: "bell", at: { node: "mycar" }, volume: 0.6 },
        { type: "flicker", duration: 1.2 },
        { type: "subtitle", text: "自分の車のアラームが鳴り出した。リモコンは、まだ押していない。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "shutter-down",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "shutter", state: "slam" },
        { type: "door", door: "shutter", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 30], volume: 1 },
        { type: "shake", intensity: 0.03, duration: 1 },
        { type: "lights", group: "exit", on: false },
        { type: "lights", group: "d1", on: false },
        { type: "lights", group: "d2", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "出口のシャッターが落ちた。灯りが奥から消えていく。南端に、あのヘッドライト。", duration: 6 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "phantom-run",
      when: { type: "after", trigger: "shutter-down", delay: 4 },
      actions: [
        { type: "visible", target: "phantom", visible: true },
        { type: "custom", name: "headOn" },
        { type: "move", target: "phantom", to: [3.5, 0, 20.5], duration: 22 },
        { type: "sound", sound: "rumble", at: { node: "phantom" }, volume: 1 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "driver-out",
      when: { type: "after", trigger: "phantom-run", delay: 24 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "slam", at: { node: "driver" }, volume: 0.8 },
        { type: "sound", sound: "breath", at: { node: "driver" }, volume: 0.8 },
        { type: "heartbeat", bpm: 135 },
        { type: "subtitle", text: "止まった車の運転席から、誰かが降りてきた。ライトを背に、こちらへ歩いてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 22, maxDistance: 14 },
      requires: ["driver-out"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "driver" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "driver", visible: true }, { type: "jumpscare", figure: "driver" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地下三階",
          text: "翌朝、駅ビルの管理人は、地下三階の隅で三日前から動かない一台の車を見つけた。\nフロアは地下二階までしかない。入庫の記録は、三日前の自分の名前だった。",
        },
      ],
    })),
  ],
};
