/**
 * IGNITEROGUE Universal Audio Engine
 * Lossless audio playback for the bootup sound.
 * Checks IndexedDB custom upload, server public audio assets (.mp3, .wav, .ogg, .m4a),
 * and handles browser autoplay policies smoothly.
 */

const DB_NAME = "IgniterogueAudioDB";
const STORE_NAME = "bootSound";
const KEY_NAME = "master_audio_file";
const METADATA_KEY = "master_audio_filename";

let soundPlayed = false;
let currentAudioInstance: HTMLAudioElement | null = null;
let masterAudioElement: HTMLAudioElement | null = null;
let audioContext: AudioContext | null = null;
let analyserNode: AnalyserNode | null = null;
let mediaElementSource: MediaElementAudioSourceNode | null = null;
let isAudioPlaying = false;
const audioStateListeners = new Set<(isPlaying: boolean) => void>();

function notifyAudioState(playing: boolean) {
  isAudioPlaying = playing;
  audioStateListeners.forEach((listener) => {
    try {
      listener(playing);
    } catch (e) {
      console.error("Audio state listener error:", e);
    }
  });
}

export function subscribeAudioState(listener: (isPlaying: boolean) => void): () => void {
  audioStateListeners.add(listener);
  listener(isAudioPlaying);
  return () => {
    audioStateListeners.delete(listener);
  };
}

export function isIgnitionSoundPlaying(): boolean {
  return isAudioPlaying;
}

export function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      try {
        audioContext = new AudioCtx();
      } catch (e) {
        console.warn("Could not create AudioContext:", e);
      }
    }
  }
  return audioContext;
}

export function getAudioAnalyser(): AnalyserNode | null {
  if (typeof window === "undefined") return null;
  const ctx = getAudioContext();
  if (ctx && !analyserNode) {
    try {
      analyserNode = ctx.createAnalyser();
      analyserNode.fftSize = 256; // 128 frequency bins
      analyserNode.smoothingTimeConstant = 0.78;
    } catch (e) {
      console.warn("Could not create AnalyserNode:", e);
    }
  }
  return analyserNode;
}

function getMasterAudio(): HTMLAudioElement {
  if (!masterAudioElement && typeof window !== "undefined") {
    masterAudioElement = new Audio();
    masterAudioElement.crossOrigin = "anonymous";
    masterAudioElement.volume = 1.0;

    masterAudioElement.addEventListener("play", () => notifyAudioState(true));
    masterAudioElement.addEventListener("playing", () => notifyAudioState(true));
    masterAudioElement.addEventListener("ended", () => notifyAudioState(false));
    masterAudioElement.addEventListener("pause", () => notifyAudioState(false));
    masterAudioElement.addEventListener("error", () => notifyAudioState(false));
  }

  // Hook into Web Audio Analyser
  const ctx = getAudioContext();
  const analyser = getAudioAnalyser();
  if (ctx && analyser && masterAudioElement && !mediaElementSource) {
    try {
      mediaElementSource = ctx.createMediaElementSource(masterAudioElement);
      mediaElementSource.connect(analyser);
      analyser.connect(ctx.destination);
    } catch (e) {
      console.warn("Could not connect mediaElementSource:", e);
    }
  }

  return masterAudioElement!;
}

let cachedFreqData: Uint8Array | null = null;
let cachedTimeData: Uint8Array | null = null;

export function getAudioData() {
  const analyser = getAudioAnalyser();
  if (!analyser) {
    return {
      amplitude: 0,
      bassEnergy: 0,
      midEnergy: 0,
      highEnergy: 0,
      frequencyData: new Uint8Array(0),
      timeDomainData: new Uint8Array(0),
      isPlaying: isAudioPlaying,
    };
  }

  if (!cachedFreqData || cachedFreqData.length !== analyser.frequencyBinCount) {
    cachedFreqData = new Uint8Array(analyser.frequencyBinCount);
  }
  if (!cachedTimeData || cachedTimeData.length !== analyser.frequencyBinCount) {
    cachedTimeData = new Uint8Array(analyser.frequencyBinCount);
  }

  analyser.getByteFrequencyData(cachedFreqData);
  analyser.getByteTimeDomainData(cachedTimeData);

  const binCount = cachedFreqData.length;
  let totalSum = 0;
  let bassSum = 0;
  let midSum = 0;
  let highSum = 0;

  const bassEnd = Math.max(1, Math.floor(binCount * 0.15));
  const midEnd = Math.max(bassEnd + 1, Math.floor(binCount * 0.55));

  for (let i = 0; i < binCount; i++) {
    const val = cachedFreqData[i];
    totalSum += val;
    if (i < bassEnd) bassSum += val;
    else if (i < midEnd) midSum += val;
    else highSum += val;
  }

  const amplitude = binCount > 0 ? totalSum / (binCount * 255) : 0;
  const bassEnergy = bassEnd > 0 ? bassSum / (bassEnd * 255) : 0;
  const midEnergy = midEnd - bassEnd > 0 ? midSum / ((midEnd - bassEnd) * 255) : 0;
  const highEnergy = binCount - midEnd > 0 ? highSum / ((binCount - midEnd) * 255) : 0;

  return {
    amplitude,
    bassEnergy,
    midEnergy,
    highEnergy,
    frequencyData: cachedFreqData,
    timeDomainData: cachedTimeData,
    isPlaying: isAudioPlaying,
  };
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject("IndexedDB not available");
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves exact binary Audio File/Blob to IndexedDB AND persists to server /public
 * without any compression, conversion, or quality alteration.
 */
export async function saveAudioFile(file: File | Blob, fileName?: string): Promise<boolean> {
  try {
    const name = fileName || (file instanceof File ? file.name : "custom-boot-sound.mp3");

    // 1. Sync to server file system so it persists for all devices & sessions
    try {
      const arrayBuffer = await file.arrayBuffer();
      await fetch('/api/upload-boot-sound', {
        method: 'POST',
        headers: {
          'Content-Type': file.type || 'audio/mpeg',
          'X-File-Name': encodeURIComponent(name),
        },
        body: arrayBuffer,
      });
    } catch (serverErr) {
      console.warn("Server sync error (IndexedDB fallback active):", serverErr);
    }

    // 2. Save exact binary Blob to browser IndexedDB
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put(file, KEY_NAME);
      localStorage.setItem(METADATA_KEY, name);
      tx.oncomplete = () => {
        console.log("Master audio file saved to IndexedDB & Server successfully.");
        resolve(true);
      };
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.error("Failed to save audio file:", err);
    return false;
  }
}

/**
 * Retrieves the stored binary Blob from IndexedDB
 */
export async function getStoredAudioBlob(): Promise<Blob | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(KEY_NAME);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

/**
 * Gets the stored audio file name if present
 */
export function getStoredAudioFileName(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(METADATA_KEY);
}

/**
 * Clears custom audio from IndexedDB and reverts to default asset
 */
export async function clearCustomAudio(): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(KEY_NAME);
    localStorage.removeItem(METADATA_KEY);
  } catch (err) {
    console.error("Failed to clear custom audio:", err);
  }
}

/**
 * Stops any currently playing boot sound
 */
export function stopIgnitionSound(): void {
  if (masterAudioElement) {
    masterAudioElement.pause();
    masterAudioElement.currentTime = 0;
  }
  if (currentAudioInstance && currentAudioInstance !== masterAudioElement) {
    currentAudioInstance.pause();
    currentAudioInstance.currentTime = 0;
  }
  notifyAudioState(false);
}

/**
 * Plays the boot sound with 100% full original fidelity and zero compression.
 * Tries:
 * 1. User's uploaded custom blob in IndexedDB
 * 2. /igniterouge-boot.wav
 * 3. /igniterouge-boot.mp3
 * 4. /boot.mp3
 * 5. /boot.wav
 */
export async function playIgnitionSound(): Promise<boolean> {
  try {
    stopIgnitionSound();

    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch (e) {
        console.warn("Could not resume AudioContext:", e);
      }
    }

    const audio = getMasterAudio();
    currentAudioInstance = audio;

    // 1. Check IndexedDB
    const customBlob = await getStoredAudioBlob();
    if (customBlob && customBlob.size > 100) {
      const blobUrl = URL.createObjectURL(customBlob);
      audio.src = blobUrl;
      await audio.play();
      soundPlayed = true;
      notifyAudioState(true);
      return true;
    }

    // 2. Candidate audio URLs in order of preference (default bootup sound MP3)
    const candidateUrls = [
      "/igniterogue-boot.mp3",
      "/boot.mp3",
      "/igniterouge-boot.mp3",
      "/igniterogue-boot.wav",
      "/igniterouge-boot.wav",
    ];

    for (const url of candidateUrls) {
      try {
        audio.src = url;
        await audio.play();
        soundPlayed = true;
        notifyAudioState(true);
        return true;
      } catch (e) {
        // Try next candidate
        console.log(`Candidate ${url} not playable, trying next.`);
      }
    }

    notifyAudioState(false);
    return false;
  } catch (err) {
    console.warn("Audio playback gesture blocked or audio not found:", err);
    notifyAudioState(false);
    return false;
  }
}

/**
 * Auto-triggers ignition sound on initial user gesture/boot
 */
export function initAutoIgnitionSound(onPlaySuccess?: () => void) {
  if (typeof window === 'undefined') return;

  const tryPlay = async () => {
    if (soundPlayed) return;
    const success = await playIgnitionSound();
    if (success) {
      removeListeners();
      if (onPlaySuccess) onPlaySuccess();
    }
  };

  const removeListeners = () => {
    window.removeEventListener('pointerdown', handleUserInteraction);
    window.removeEventListener('click', handleUserInteraction);
    window.removeEventListener('keydown', handleUserInteraction);
    window.removeEventListener('touchstart', handleUserInteraction);
    window.removeEventListener('scroll', handleUserInteraction);
  };

  const handleUserInteraction = () => {
    tryPlay();
  };

  setTimeout(tryPlay, 100);

  window.addEventListener('pointerdown', handleUserInteraction, { once: true });
  window.addEventListener('click', handleUserInteraction, { once: true });
  window.addEventListener('keydown', handleUserInteraction, { once: true });
  window.addEventListener('touchstart', handleUserInteraction, { once: true });
  window.addEventListener('scroll', handleUserInteraction, { once: true });
}

export function isAudioPlayed(): boolean {
  return soundPlayed;
}
