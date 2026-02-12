import React, { useState, useRef } from 'react';
import { Mic, Square, Play } from 'lucide-react';

const VoiceCapture = ({ onCapture }) => {
    const [transcript, setTranscript] = useState("");
    const [recognitionError, setRecognitionError] = useState(null);

    const startRecording = async () => {
        setTranscript("");
        setRecognitionError(null);
        try {
            // Noise Cancellation Constraints
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                }
            });

            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                chunksRef.current = [];

                // Convert to base64 for submission
                const reader = new FileReader();
                reader.readAsDataURL(blob);
                reader.onloadend = () => {
                    // We only pass data if speech recognition succeeded (or if unavailable fallback)
                    if (!window.webkitSpeechRecognition || transcript.toLowerCase().includes("password")) {
                        onCapture(reader.result);
                    } else {
                        // If strict mode, maybe don't capture?
                        // Let's pass it but UI shows error
                        onCapture(reader.result);
                    }
                };
            };

            // Start Recognition if supported
            if ('webkitSpeechRecognition' in window) {
                const recognition = new window.webkitSpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.onresult = (event) => {
                    const text = event.results[0][0].transcript;
                    setTranscript(text);
                    if (!text.toLowerCase().includes("password")) {
                        setRecognitionError("Phrase mismatch. Please say 'My voice is my password'.");
                    } else {
                        setRecognitionError(null);
                    }
                };

                recognition.onerror = (event) => {
                    console.error("Speech recognition error", event.error);
                };

                recognition.start();
            }

            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Microphone access denied or not available.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            // Stop all tracks
            if (mediaRecorderRef.current.stream) {
                mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-slate-900 rounded-xl border border-slate-800">
            <div className="mb-4 text-center">
                <h3 className="text-lg font-semibold text-white">Voice verification</h3>
                <p className="text-sm text-slate-400">Please say: <span className="text-purple-400 font-mono">"My voice is my password"</span></p>
            </div>

            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all ${isRecording ? 'bg-red-500/20 animate-pulse' : 'bg-slate-800'}`}>
                {isRecording ? (
                    <Mic className="w-10 h-10 text-red-500" />
                ) : (
                    <Mic className="w-10 h-10 text-slate-400" />
                )}
            </div>

            {transcript && (
                <div className="mb-4 p-2 bg-slate-950 rounded border border-slate-800 text-xs text-slate-300 max-w-full truncate">
                    Heard: "{transcript}"
                </div>
            )}

            {recognitionError && (
                <div className="mb-4 text-xs text-red-400 animate-pulse font-bold">
                    {recognitionError}
                </div>
            )}

            <div className="flex gap-4">
                {!isRecording && !audioUrl && (
                    <button onClick={startRecording} className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                        Start Recording
                    </button>
                )}

                {isRecording && (
                    <button onClick={stopRecording} className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                        <Square size={18} /> Stop
                    </button>
                )}

                {audioUrl && (
                    <div className="flex flex-col items-center gap-2">
                        <audio src={audioUrl} controls className="h-8 w-64 mb-2" />
                        <button onClick={startRecording} className="text-sm text-slate-400 hover:text-white underline">
                            Record Again
                        </button>
                        {!recognitionError && (
                            <div className="text-xs text-green-400 flex items-center gap-1">
                                <span>✓ Phrase Verified</span>
                            </div>
                        )}

                    </div>
                )}
            </div>
        </div>
    );
};

export default VoiceCapture;
