import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お膳が増える」の演出データ。
 * 廊下灯 group hall、広間灯 group din、お膳の看板 z1〜z5（順に表示、z5 は interact）、襖の看板 fusuma-sign（interact）と襖 fusuma-d、人影 seat1 / seat2 / okami。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "minshuku-r8ze",
  title: "お膳が増える",
  intro: [
    "山あいの小さな民宿。冬の平日で、宿泊客はあなたひとり。",
    "夕食の時間だと、女将の声がした。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.04, 0.03, 0.03], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山あいの民宿。今夜の宿泊客は、あなた一人。夕食は広間で、と言われた。", duration: 5 },
        { type: "objective", text: "大広間へ行く" },
      ],
    },
    {
      id: "sign-look",
      when: { type: "look", target: "dinner", maxAngleDeg: 30, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "夕食 七時。お客様、お一人様。……と、書いてある。", duration: 5 },
      ],
    },
    {
      id: "open",
      when: { type: "interact", target: "fusuma-sign", label: "大広間の襖を開ける", maxDistance: 3 },
      actions: [
        { type: "door", door: "fusuma-d", state: "open" },
        { type: "sound", sound: "creak", at: { node: "fusuma-d" }, volume: 0.5 },
        { type: "subtitle", text: "広間の座卓に、お膳がひとつ。湯気が立っている。……あなたのだろう。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
        { type: "objective", text: "席に着く" },
      ],
    },
    {
      id: "auto-open",
      when: { type: "time", at: 40 },
      unless: ["open"],
      actions: [
        { type: "door", door: "fusuma-d", state: "open" },
        { type: "subtitle", text: "襖が、ひとりでに開いた。座卓にお膳がひとつ。", duration: 5 },
      ],
    },
    {
      id: "z2",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "z2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "お膳が、ふたつになっている。ふたつ目にも、湯気。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
        { type: "visible", target: "seat1", visible: true },
      ],
    },
    {
      id: "seat1-gone",
      when: { type: "lookAway", target: "seat1", minAngleDeg: 65 },
      requires: ["z2"],
      actions: [
        { type: "visible", target: "seat1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z3",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "z3", visible: true },
        { type: "visible", target: "z4", visible: true },
        { type: "lights", group: "din", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "照明が揺れた。気づけば、お膳は四つ。座布団に、後ろ姿が並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "visible", target: "seat1", visible: true },
        { type: "visible", target: "seat2", visible: true },
      ],
    },
    {
      id: "z5",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "z5", visible: true },
        { type: "lights", group: "din", on: true },
        { type: "face", target: "seat1" },
        { type: "face", target: "seat2" },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "door", door: "fusuma-d", state: "close" },
        { type: "subtitle", text: "襖が閉まった。五つ目のお膳は、あなたの前。全員が、こちらを向いて、笑っている。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "objective", text: "お膳の湯のみに、手を伸ばす" },
      ],
    },
    {
      id: "cup",
      when: { type: "interact", target: "z5", label: "湯のみを取る", maxDistance: 3 },
      requires: ["z5"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "okami", visible: true },
        { type: "sound", sound: "giggle", at: { node: "okami" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "湯のみは、熱い。顔を上げると、座卓の端に、女将が座っている。", duration: 5 },
      ],
    },
    {
      id: "cup-auto",
      when: { type: "after", trigger: "z5", delay: 34 },
      unless: ["cup", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "okami", visible: true },
        { type: "face", target: "okami" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "座卓の端に、女将が、いつの間にか座っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "okami", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["cup", "cup-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "okami" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "okami" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お膳が増える",
          text: "翌朝の宿帳に、宿泊客は一名と記されていた。\n食器の洗い場には、湯のみが、十人分、伏せてあった。",
        },
      ],
    })),
  ],
};
