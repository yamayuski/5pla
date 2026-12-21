import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃トンネルの保守点検」の演出データ。
 * interact 連鎖、zone 発火、人影 untenshu5 / untenshu6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonneru-jisho-30nv",
  title: "廃トンネルの保守点検",
  intro: [
    "夜の廃トンネル。",
    "遠くで、風の抜ける音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の廃トンネル。壁の亀裂を、点検する。", duration: 5 },
        { type: "objective", text: "距離標を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyori", label: "距離標を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyori" }, volume: 0.6 },
        { type: "subtitle", text: "距離標が、一〇〇、九〇〇、八〇〇と、減る。歩いた距離は、それ以上。", duration: 5 },
        { type: "objective", text: "点検ハンマーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hammer", label: "点検ハンマーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hammer" }, volume: 0.6 },
        { type: "subtitle", text: "点検ハンマーで、壁を叩く。返ってくる音が、中空。向こう側から、叩き返してくる。", duration: 5 },
        { type: "objective", text: "避難坑を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hinan", label: "避難坑を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hinan" }, volume: 0.6 },
        { type: "subtitle", text: "避難坑の扉が、少し、開いている。中に、昨日までの点検員の、ヘルメット。", duration: 5 },
        { type: "objective", text: "反射板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hansha", label: "反射板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hansha" }, volume: 0.6 },
        { type: "subtitle", text: "反射板が、一つ、あなたの動きに、合わせて、瞬く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "風が、トンネルの奥から、一定の間隔で、吹き込む。呼吸のように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トンネルの奥に、ヘッドライトのない、一台の車。運転席の人影が、ハンドルを握ったまま、前を、ずっと、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "トンネルの奥から、無数のヘッドライトが、一斉に点灯する。車列が、轟音と共に、あなたに、向かって、突進してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu6", visible: false },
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
        { type: "lights", group: "tj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "トンネルの奥から、遠い、エンジンの音が、少しずつ、大きくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu6", visible: true },
        { type: "move", target: "untenshu6", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃トンネルの保守点検",
          text: "「通行止めです」\n翌朝、廃トンネルの入口で、点検用の車が、無人のまま、見つかった。助手席には、あなたの、ヘルメットだけが、置かれていた。",
        },
      ],
    })),
  ],
};
