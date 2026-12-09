import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「トロッコ道」の演出データ。
 * 坑内灯 group mine、崩落前の灯り group end、待避所の看板 niche1〜4（interact）、人影 m1〜m4 / foreman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "torokko-e2jv",
  title: "トロッコ道",
  intro: [
    "廃坑の保守点検。トロッコの軌道を、一人で歩く。",
    "坑内の灯りは、ところどころ、残っている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.016 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "廃坑の保守点検。トロッコの軌道を、一人で歩く。", duration: 5 },
        { type: "objective", text: "待避所を順に点検する" },
      ],
    },
    {
      id: "n1",
      when: { type: "interact", target: "niche1", label: "待避所を点検する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "m1", visible: true },
        { type: "subtitle", text: "一つ目。空っぽの待避所。……ヘルメットが、一つ、置いてある。まだ、温かい。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "n2",
      when: { type: "interact", target: "niche2", label: "待避所を点検する", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "m2", visible: true },
        { type: "subtitle", text: "二つ目。……待避所の奥で、人が、うずくまっている。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "m1", minAngleDeg: 65 },
      requires: ["n1"],
      actions: [
        { type: "visible", target: "m1", visible: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "遠くから、トロッコの音。軌道が、かすかに、震えている。", duration: 5 },
      ],
    },
    {
      id: "auto-t",
      when: { type: "time", at: 70 },
      unless: ["n1"],
      actions: [
        { type: "visible", target: "m1", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "軌道の継ぎ目が、かたん、かたん、と鳴っている。誰も、乗っていない、トロッコの音。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "n3",
      when: { type: "interact", target: "niche3", label: "待避所を点検する", maxDistance: 3 },
      requires: ["n2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "m3", visible: true },
        { type: "subtitle", text: "三つ目。人影が、さっきより、軌道の近くに立っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "mine", on: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.05, duration: 3 },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "トロッコの音が、すぐ後ろまで来ている。坑内の灯りが、順に、消えていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "待避所へ飛び込む" },
      ],
    },
    {
      id: "n4",
      when: { type: "interact", target: "niche4", label: "待避所へ入る", maxDistance: 3 },
      requiresAny: ["n3", "dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "m4", visible: true },
        { type: "visible", target: "foreman", visible: true },
        { type: "face", target: "foreman" },
        { type: "sound", sound: "whisper", at: { node: "foreman" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "待避所に入ると、音が止まった。崩落の前に、坑夫の人影が、ずっと、立っている。", duration: 5 },
      ],
    },
    {
      id: "n4-auto",
      when: { type: "time", at: 205 },
      unless: ["n4", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "foreman", visible: true },
        { type: "face", target: "foreman" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "崩落の前に、赤い灯りが点いた。坑夫が、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "foreman", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["n4", "n4-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "foreman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "foreman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "トロッコ道",
          text: "翌朝の保守記録には、昨夜の点検員の名前はなかった。\n軌道のレールの上には、新しい油が、あなたの足跡の形に、塗られていた。",
        },
      ],
    })),
  ],
};
