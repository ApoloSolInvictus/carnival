"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { Icon } from "@/components/visuals";
import { MAX_VOICE_DURATION_SECONDS, MAX_VOICE_SIZE_BYTES, validateVoicePayload } from "@/lib/media-policy.mjs";

type RecorderState = "idle" | "recording" | "paused" | "preview";

const supportedMimeTypes = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];

export function VoiceRecorder({ onSend }: { onSend: (blob: Blob, durationSeconds: number) => void }) {
  const { t } = useLocale();
  const [state, setState] = useState<RecorderState>("idle");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [preview, setPreview] = useState<{ url: string; blob: Blob; duration: number } | null>(null);
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const cancelRef = useRef(false);
  const startedAtRef = useRef(0);
  const accumulatedMsRef = useRef(0);
  const stopRef = useRef<(cancelled: boolean) => void>(() => undefined);
  const mountedRef = useRef(false);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cancelRef.current = true;
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== "inactive") recorder.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (state !== "recording") return;
    const timer = window.setInterval(() => {
      const seconds = Math.floor((accumulatedMsRef.current + Date.now() - startedAtRef.current) / 1000);
      setElapsedSeconds(seconds);
      if (seconds >= MAX_VOICE_DURATION_SECONDS) stopRef.current(false);
    }, 250);
    return () => window.clearInterval(timer);
  }, [state]);

  function releaseStream() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }

  function clearPreview() {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
    setPreview(null);
  }

  function stopRecording(cancelled: boolean) {
    cancelRef.current = cancelled;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      if (recorder.state === "recording" && startedAtRef.current) {
        accumulatedMsRef.current += Date.now() - startedAtRef.current;
        startedAtRef.current = 0;
      }
      recorder.stop();
      return;
    }
    releaseStream();
    if (mountedRef.current) setState("idle");
  }
  stopRef.current = stopRecording;

  async function startRecording() {
    clearPreview();
    setError("");
    setElapsedSeconds(0);
    accumulatedMsRef.current = 0;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setError(t("voice.error.secure"));
      return;
    }
    if (typeof MediaRecorder === "undefined") {
      setError(t("voice.error.unsupported"));
      return;
    }
    const mimeType = supportedMimeTypes.find((candidate) => MediaRecorder.isTypeSupported(candidate));
    if (!mimeType) {
      setError(t("voice.error.format"));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      chunksRef.current = [];
      cancelRef.current = false;
      const recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 128_000 });
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        releaseStream();
        recorderRef.current = null;
        if (!mountedRef.current) return;
        if (cancelRef.current) {
          chunksRef.current = [];
          setState("idle");
          setElapsedSeconds(0);
          return;
        }
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || mimeType });
        const duration = Math.min(MAX_VOICE_DURATION_SECONDS, Math.ceil(accumulatedMsRef.current / 1000));
        const issue = validateVoicePayload({ mimeType: blob.type, sizeBytes: blob.size, durationSeconds: duration });
        chunksRef.current = [];
        if (issue) {
          setError(t(issue === "unsupported-type" ? "voice.error.format" : issue === "invalid-size" ? "voice.error.size" : "voice.error.duration"));
          setState("idle");
          return;
        }
        const url = URL.createObjectURL(blob);
        previewUrlRef.current = url;
        setPreview({ url, blob, duration });
        setElapsedSeconds(duration);
        setState("preview");
      };
      recorder.start(250);
      startedAtRef.current = Date.now();
      setState("recording");
    } catch {
      releaseStream();
      setError(t("voice.error.permission"));
      setState("idle");
    }
  }

  function togglePause() {
    const recorder = recorderRef.current;
    if (!recorder) return;
    if (recorder.state === "recording") {
      accumulatedMsRef.current += Date.now() - startedAtRef.current;
      startedAtRef.current = 0;
      recorder.pause();
      setState("paused");
    } else if (recorder.state === "paused") {
      startedAtRef.current = Date.now();
      recorder.resume();
      setState("recording");
    }
  }

  function sendPreview() {
    if (!preview) return;
    const issue = validateVoicePayload({ mimeType: preview.blob.type, sizeBytes: preview.blob.size, durationSeconds: preview.duration });
    if (issue) {
      setError(t(issue === "unsupported-type" ? "voice.error.format" : issue === "invalid-size" ? "voice.error.size" : "voice.error.duration"));
      return;
    }
    onSend(preview.blob, preview.duration);
    clearPreview();
    setState("idle");
    setElapsedSeconds(0);
  }

  const timeLabel = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, "0")}:${String(elapsedSeconds % 60).padStart(2, "0")}`;

  return (
    <div className="voice-recorder">
      <div className="voice-recorder__row">
        {state === "idle" && <button type="button" className="voice-recorder__action" onClick={startRecording}><Icon name="mic" size={16} />{t("voice.record")}</button>}
        {(state === "recording" || state === "paused") && <>
          <span className={`voice-recorder__pulse${state === "paused" ? " voice-recorder__pulse--paused" : ""}`} aria-hidden="true" />
          <strong className="voice-recorder__timer" aria-live="off">{timeLabel}</strong>
          <span className="voice-recorder__status" role="status" aria-live="polite">{t(state === "paused" ? "voice.paused" : "voice.recording")}</span>
          <button type="button" className="voice-recorder__action" onClick={togglePause}><Icon name={state === "paused" ? "play" : "pause"} size={15} />{t(state === "paused" ? "voice.resume" : "voice.pause")}</button>
          <button type="button" className="voice-recorder__action voice-recorder__action--quiet" onClick={() => stopRecording(true)}><Icon name="close" size={15} />{t("voice.cancel")}</button>
          <button type="button" className="voice-recorder__action voice-recorder__action--dark" onClick={() => stopRecording(false)}><Icon name="check" size={15} />{t("voice.finish")}</button>
        </>}
        {state === "preview" && preview && <>
          <audio controls preload="metadata" src={preview.url} aria-label={t("voice.preview")} />
          <span className="voice-recorder__status">{timeLabel} · {(preview.blob.size / 1024).toFixed(0)} KB</span>
          <button type="button" className="voice-recorder__action voice-recorder__action--quiet" onClick={() => { clearPreview(); setState("idle"); }}><Icon name="close" size={15} />{t("voice.cancel")}</button>
          <button type="button" className="voice-recorder__action voice-recorder__action--dark" onClick={sendPreview}><Icon name="send" size={15} />{t("voice.addDemo")}</button>
        </>}
      </div>
      <p className="voice-recorder__note">{t("voice.localOnly", { size: (MAX_VOICE_SIZE_BYTES / 1024 / 1024).toFixed(0), duration: MAX_VOICE_DURATION_SECONDS })}</p>
      {error && <p className="voice-recorder__error" role="alert">{error}</p>}
    </div>
  );
}
