import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「見世物小屋」の演出データ。
 * 展示灯 group show、最後の出し物の灯り group exh、説明札 plate1〜4 と幕の看板 curtain-sign（interact）、人影 inmate1〜3 / exhibit。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "misemono-f6nd",
  title: "見世物小屋",
  intro: [
    "冬祭りの片隅にひっそりと建つ、見世物小屋。",
    "次の客は、あなた一人。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.05, 0.02, 0.02], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.3 },
        { type: "subtitle", text: "冬祭りの片隅の、見世物小屋。木戸銭を払った。次の客は、いない。", duration: 5 },
        { type: "objective", text: "展示を順に見て回る" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "plate1", label: "札を読む", maxDistance: 3 },
      actions: [
        { type: "visible", target: "inmate1", visible: true },
        { type: "sound", sound: "whisper", at: "player", volume: 0.3 },
        { type: "subtitle", text: "一つ目の檻。作り物の蛇。……檻の中の人形が、ほんの少し、息をしている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "plate2", label: "札を読む", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "inmate2", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "二つ目。毛むくじゃらの、作り物。……さっきの檻の中のものが、いない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "in1-gone",
      when: { type: "lookAway", target: "inmate1", minAngleDeg: 65 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "inmate1", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "auto-p",
      when: { type: "time", at: 70 },
      unless: ["p1"],
      actions: [
        { type: "visible", target: "inmate1", visible: true },
        { type: "sound", sound: "whisper", at: "player", volume: 0.3 },
        { type: "subtitle", text: "奥の檻の中で、作り物の顔が、こちらを向いた気がした。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "plate3", label: "札を読む", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "visible", target: "inmate3", visible: true },
        { type: "lights", group: "show", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "三つ目。笑う子ども。……札の説明は、あなたの笑顔を、そのまま写したものだった。ランプが、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "drone", level: 0.25 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 140 },
      unless: ["p3"],
      actions: [
        { type: "lights", group: "show", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "展示の灯りが、順に消えていく。", duration: 5 },
        { type: "drone", level: 0.25 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "p4",
      when: { type: "interact", target: "plate4", label: "札を読む", maxDistance: 3 },
      requiresAny: ["p3", "auto-dark"],
      actions: [
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "subtitle", text: "最後の檻の札には、あなたの、名前。檻の中は、空っぽだった。……入口の幕が、背後で閉じた。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "奥の幕を開ける" },
      ],
    },
    {
      id: "curtain",
      when: { type: "interact", target: "curtain-sign", label: "幕を開ける", maxDistance: 3 },
      requires: ["p4"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "exh", on: true },
        { type: "visible", target: "exhibit", visible: true },
        { type: "face", target: "exhibit" },
        { type: "sound", sound: "whisper", at: { node: "exhibit" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "幕の向こうの舞台に、あなたと同じ服の人が、立っていた。笑っている。", duration: 5 },
      ],
    },
    {
      id: "curtain-auto",
      when: { type: "time", at: 210 },
      unless: ["curtain", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "exh", on: true },
        { type: "visible", target: "exhibit", visible: true },
        { type: "face", target: "exhibit" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "幕が、ひとりでに、開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "exhibit", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["curtain", "curtain-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "exhibit" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "exhibit" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "見世物小屋",
          text: "翌朝、冬祭りの片付けで、見世物小屋のテントは、跡形もなく、消えていた。\n木戸銭の箱には、あなたの払った小銭が、そのまま、入っていた。",
        },
      ],
    })),
  ],
};
