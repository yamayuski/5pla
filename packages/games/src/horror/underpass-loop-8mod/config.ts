import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「通路」の演出データ。
 * 突端の扉 exit-door を調べるたびにフック toStart で始点へ戻る。周回ごとに poster-a/b/c、人影 walker、背後の chaser。
 * 蛍光灯 group tube。gate-N は「扉の鍵が開く」時刻、loop-N が N 回目の周回。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const locked = (id: string, extra: { requires?: string[]; unless: string[]; text: string }) => ({
  id,
  when: { type: "interact" as const, target: "exit-door", label: "扉を開ける", maxDistance: 2.4 },
  requires: extra.requires,
  unless: extra.unless,
  once: false,
  actions: [
    { type: "sound" as const, sound: "rattle" as const, at: { node: "exit-door" }, volume: 0.5 },
    { type: "subtitle" as const, text: extra.text, duration: 4 },
  ],
});

export const config: HorrorConfig = {
  slug: "underpass-loop-8mod",
  title: "通路",
  intro: [
    "駅前の地下連絡通路。非常口の案内は、突き当たりを指している。",
    "三十六メートルの一本道。……そのはずなのに、この壁のポスターを、さっきも見た。",
  ],
  spawn: { position: [0, 1.6, 1.6], lookAt: [0, 1.5, 20] },
  fog: { color: [0.03, 0.035, 0.03], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.85, 0.95, 0.85] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 14, color: [0.95, 1, 0.95] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "蛍光灯のうなりと、自分の足音だけ。地上の出口を探す。", duration: 5 },
        { type: "objective", text: "突き当たりの非常口から地上へ出る" },
      ],
    },
    { id: "gate-1", when: { type: "time", at: 35 }, actions: [{ type: "sound", sound: "chime", at: { node: "exit-door" }, volume: 0.6 }] },
    locked("locked-1", { unless: ["gate-1"], text: "鍵がかかっている。壁の奥から、小さく「カチ、カチ」と音がする。" }),
    {
      id: "loop-1",
      when: { type: "interact", target: "exit-door", label: "扉を開ける", maxDistance: 2.4 },
      requires: ["gate-1"],
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "custom", name: "toStart" },
        { type: "subtitle", text: "扉を抜けた先は、また同じ通路の入口だった。……ポスターの写真が、黒く塗られている。", duration: 6 },
        { type: "custom", name: "poster2" },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    // ---- 二周目：人影が立つ ----
    { id: "gate-2", when: { type: "time", at: 90 }, requires: ["loop-1"], actions: [{ type: "sound", sound: "chime", at: { node: "exit-door" }, volume: 0.6 }] },
    locked("locked-2", { requires: ["loop-1"], unless: ["gate-2"], text: "また鍵がかかっている。" }),
    {
      id: "walker-show",
      when: { type: "time", at: 105 },
      requires: ["loop-1"],
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "static", at: { node: "walker" }, volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、人が立っている。こちらに背を向けて……いや、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "walker-near",
      when: { type: "lookAway", target: "walker", minAngleDeg: 60 },
      requires: ["walker-show"],
      actions: [{ type: "move", target: "walker", to: [0, 0, 18], duration: 0.3 }, { type: "sound", sound: "step", at: "behind", volume: 0.5 }],
    },
    {
      id: "loop-2",
      when: { type: "interact", target: "exit-door", label: "扉を開ける", maxDistance: 2.4 },
      requires: ["loop-1", "gate-2"],
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "visible", target: "walker", visible: false },
        { type: "custom", name: "toStart" },
        { type: "custom", name: "poster3" },
        { type: "subtitle", text: "三周目。ポスターには赤い字で「みつけた」とだけ書かれている。", duration: 5 },
        { type: "lights", group: "tube", on: false },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    { id: "lights-back", when: { type: "after", trigger: "loop-2", delay: 4 }, actions: [{ type: "lights", group: "tube", on: true }, { type: "flicker", duration: 1.2 }] },
    // ---- 三周目：灯りが落ちる ----
    { id: "gate-3", when: { type: "time", at: 170 }, requires: ["loop-2"], actions: [{ type: "sound", sound: "chime", at: { node: "exit-door" }, volume: 0.6 }] },
    locked("locked-3", { requires: ["loop-2"], unless: ["gate-3"], text: "扉は固く閉ざされている。背後で、足音が一歩だけ鳴った。" }),
    {
      id: "walker-show-2",
      when: { type: "time", at: 185 },
      requires: ["loop-2"],
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "move", target: "walker", to: [0, 0, 14], duration: 0.1 },
        { type: "sound", sound: "whisper", at: { node: "walker" }, volume: 0.6 },
        { type: "subtitle", text: "さっきの人が、さっきより近くに立っている。", duration: 4 },
      ],
    },
    {
      id: "loop-3",
      when: { type: "interact", target: "exit-door", label: "扉を開ける", maxDistance: 2.4 },
      requires: ["loop-2", "gate-3"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "custom", name: "toStart" },
        { type: "lights", group: "tube", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 6 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "四周目。蛍光灯が全部落ちた。ライトの先で、通路は少しずつ長くなっていく気がする。", duration: 6 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    { id: "gate-4", when: { type: "time", at: 235 }, requires: ["loop-3"], actions: [{ type: "sound", sound: "chime", at: { node: "exit-door" }, volume: 0.7 }] },
    locked("locked-4", { requires: ["loop-3"], unless: ["gate-4"], text: "押しても引いても動かない。" }),
    {
      id: "last-door",
      when: { type: "interact", target: "exit-door", label: "扉を開ける", maxDistance: 2.4 },
      requires: ["loop-3", "gate-4"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "creak", at: { node: "exit-door" }, volume: 0.8 },
        { type: "visible", target: "chaser", visible: true },
        { type: "move", target: "chaser", to: [0, 0, 28], duration: 14 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 135 },
        { type: "subtitle", text: "扉の向こうは、通路の入口。そして背後の闇から、走ってくる足音。", duration: 6 },
        { type: "objective", text: "" },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "chaser", maxAngleDeg: 22, maxDistance: 20 },
      requires: ["last-door"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "chaser" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "visible", target: "chaser", visible: true }, { type: "jumpscare", figure: "chaser" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "通路",
          text: "翌朝、清掃員は連絡通路の突き当たりで、五周ぶんの靴跡が一本の道に重なっているのを見つけた。\n壁のポスターは、また新しいものに貼り替わっていた。",
        },
      ],
    })),
  ],
};
