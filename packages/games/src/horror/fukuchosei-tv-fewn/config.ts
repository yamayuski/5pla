import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「テレビ局の副調整室」の演出データ。
 * interact 連鎖、zone 発火、人影 kuroko / kuroko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fukuchosei-tv-fewn",
  title: "テレビ局の副調整室",
  intro: [
    "深夜の放送局。",
    "機材の低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "深夜の放送局。副調整室で、送出を確認する。", duration: 5 },
        { type: "objective", text: "モニター壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor", label: "モニター壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "モニターに、無人の廊下。カメラが、ゆっくり、この部屋へ、近づいてくる。", duration: 5 },
        { type: "objective", text: "スイッチャーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "switcher", label: "スイッチャーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "switcher" }, volume: 0.6 },
        { type: "subtitle", text: "スイッチャーの出力が、全て、同じ映像。あなたの後頭部の、アップ。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "clock5", label: "時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock5" }, volume: 0.6 },
        { type: "subtitle", text: "時計の秒針が、逆に、回る。放送時間が、昨日に、戻っている。", duration: 5 },
        { type: "objective", text: "台本を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daihon", label: "台本を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daihon" }, volume: 0.6 },
        { type: "subtitle", text: "台本の次のコーナー。「視聴者の、あなたに、会いに行きます」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "モニターのひとつが、ふっと、切り替わる。誰も、スイッチャーに、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kuroko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス越しのスタジオに、黒ずくめの人影。カメラを、あなたの方へ、向けている。赤いランプが、点灯。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kuroko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kuroko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kuroko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全モニターに、あなたの顔が映る。画面の中のあなたが、同時に、振り向く。スタジオの扉が、開く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kuroko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kuroko2", visible: false },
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
        { type: "lights", group: "fc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全モニターが、砂嵐になる。ガラスの向こうの、スタジオの扉が、開く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kuroko2", visible: true },
        { type: "move", target: "kuroko2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kuroko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuroko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuroko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "テレビ局の副調整室",
          text: "「放送、終了です」\n翌朝、録画された放送の最後に、あなたの背中が、映っていた。振り向いた顔は、映っていなかった。",
        },
      ],
    })),
  ],
};
