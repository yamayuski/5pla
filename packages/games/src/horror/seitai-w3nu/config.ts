import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「施術室」の演出データ。
 * 施術室の灯り group room / bed、カーテン下の足 feet1〜4（切り替え）、カーテンの看板 peek（interact）、人影 therapist / guest。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seitai-w3nu",
  title: "施術室",
  intro: [
    "夜間営業の整体院。急な腰痛で、駆け込んだ。",
    "受付には誰もいない。奥から、カーテンを引く音がする。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜間営業の整体院。受付に誰もいない。奥のカーテンの向こうで、音がする。", duration: 5 },
        { type: "objective", text: "施術室のカーテンを確かめる" },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "visible", target: "feet1", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.3 },
        { type: "subtitle", text: "一番手前のカーテンの下に、足が、一組。裸足だ。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "f2",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "feet2", visible: true },
        { type: "subtitle", text: "二つ目のカーテンの下にも、足。……さっきまで、このベッドは、空いていた。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "peek1",
      when: { type: "interact", target: "peek", label: "カーテンを開ける", maxDistance: 3 },
      requires: ["f2"],
      unless: ["lights-out"],
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.5 },
        { type: "visible", target: "feet1", visible: false },
        { type: "subtitle", text: "開けた。ベッドは、空。……足だけが、さっきまで、あった位置に、濡れた跡を残している。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "f3",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "feet3", visible: true },
        { type: "visible", target: "feet4", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "三つ目、四つ目。足が、ぜんぶのカーテンの下に、並んだ。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "lights-out",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "lights", group: "bed", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "手前の照明が落ち、奥のベッドだけが、白く浮かぶ。……足が、全部、カーテンの内側に、引っ込んだ。", duration: 5 },
        { type: "visible", target: "feet1", visible: false },
        { type: "visible", target: "feet2", visible: false },
        { type: "visible", target: "feet3", visible: false },
        { type: "visible", target: "feet4", visible: false },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "施術者を探す" },
      ],
    },
    {
      id: "therapist",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "therapist", visible: true },
        { type: "face", target: "therapist" },
        { type: "sound", sound: "whisper", at: { node: "therapist" }, volume: 0.6 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "カーテンの陰から、白衣の人が、ゆっくり、出てきた。「お待たせしました。……では、うつぶせに」", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "therapist", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["therapist"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "therapist" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "therapist" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "施術室",
          text: "翌朝、整体院の予約表には、今夜の予約が、ひとつだけ、記入されていた。\n名前の欄は、あなたの字で、書かれていた。",
        },
      ],
    })),
  ],
};
