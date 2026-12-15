// Voz de respaldo con las voces que trae Windows (gratis, sin internet ni cupo). Devuelve PCM 16 bits, mono, 25,44 kHz (el ritmo con que se reproduce).
import { spawn } from 'node:child_process';
import path from 'node:path';

const SCRIPT = `
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$v = $s.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -like 'es*' } | Select-Object -First 1
if ($v) { $s.SelectVoice($v.VoiceInfo.Name) }
$s.Rate = 1
$f = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(25440, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$m = New-Object System.IO.MemoryStream
$s.SetOutputToAudioStream($m, $f)
$t = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::In.ReadToEnd()))
$s.Speak($t)
$b = $m.ToArray()
$s.Dispose()
$o = [Console]::OpenStandardOutput()
$o.Write($b, 0, $b.Length)
$o.Flush()
`;

export const WINDOWS_VOICE = process.platform === 'win32';

// El texto viaja por la entrada estandar: nunca forma parte del comando.
export function windowsSpeak(text, { signal, timeout = 30_000, run = spawn } = {}) {
  return new Promise((resolve, reject) => {
    const exe = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const p = run(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(SCRIPT, 'utf16le').toString('base64')], { windowsHide: true, signal, timeout });
    const out = [], err = [];
    p.stdout.on('data', (d) => out.push(d));
    p.stderr.on('data', (d) => err.push(d));
    p.on('error', reject);
    p.on('close', (code) => {
      let pcm = Buffer.concat(out);
      pcm = pcm.subarray(0, pcm.length - (pcm.length % 2));
      if (code === 0 && pcm.length) resolve(pcm);
      else reject(new Error(`Voz de Windows: ${Buffer.concat(err).toString().slice(0, 200) || `codigo ${code}`}`));
    });
    p.stdin.on('error', () => {});
    p.stdin.end(Buffer.from(String(text).replace(/<[^>]*>/g, ' '), 'utf8').toString('base64'));
  });
}
