/* app/interview/[id]/page.jsx */
"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Video,
  ScreenShare,
  Mic,
  MicOff,
  Type,
  Send,
  Play,
  Square,
  CheckCircle,
  AlertCircle,
  Clock,
  User,
  Upload,
  Settings,
  SkipForward,
  X,
} from "lucide-react";

export default function AIInterviewPage() {
  const { id } = useParams();
  const router = useRouter();

  // Recording states
  const [setupComplete, setSetupComplete] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [screenReady, setScreenReady] = useState(false);
  const [micReady, setMicReady] = useState(false);
  const [recording, setRecording] = useState(false);

  // Interview states
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [inputMethod, setInputMethod] = useState("text");
  const [isListening, setIsListening] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Per-question audio recording states
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [questionAudioStartTimes, setQuestionAudioStartTimes] = useState({});

  // Refs
  const camVideoRef = useRef(null);
  const previewVideoRef = useRef(null);
  const camStreamRef = useRef(null);
  const scrStreamRef = useRef(null);
  const micStreamRef = useRef(null);
  const camRecorderRef = useRef(null);
  const scrRecorderRef = useRef(null);
  const questionAudioRecorderRef = useRef(null);
  const recognitionRef = useRef(null);
  const camChunksRef = useRef([]);
  const scrChunksRef = useRef([]);
  const questionAudioChunksRef = useRef([]);

  // Store audio recordings for each question
  const [questionAudioBlobs, setQuestionAudioBlobs] = useState({});

  // Mock interview data
  const interviewData = {
    title: "Senior Frontend Developer Interview",
    duration: 30,
    questions: [
      {
        id: 1,
        text: "Tell me about yourself and your experience with React development. What projects have you worked on that you're most proud of?",
        timeLimit: 3,
      },
      {
        id: 2,
        text: "Describe a challenging bug you encountered in a React application. How did you identify and solve it?",
        timeLimit: 4,
      },
      {
        id: 3,
        text: "How do you handle state management in large React applications? What are the pros and cons of different approaches you've used?",
        timeLimit: 5,
      },
      {
        id: 4,
        text: "Explain how you would optimize the performance of a React application that's rendering slowly.",
        timeLimit: 4,
      },
      {
        id: 5,
        text: "What's your approach to testing React components? Walk me through your testing strategy.",
        timeLimit: 3,
      },
    ],
  };

  // PROPER STREAM CLEANUP FUNCTION - Like Google Meet
  const stopAllStreams = () => {
    // Stop all media tracks to release devices and remove recording indicators
    [camStreamRef.current, micStreamRef.current, scrStreamRef.current].forEach(
      (stream) => {
        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
        }
      },
    );

    // Clear video elements
    if (camVideoRef.current) {
      camVideoRef.current.srcObject = null;
    }
    if (previewVideoRef.current) {
      previewVideoRef.current.srcObject = null;
    }

    // Reset stream refs
    camStreamRef.current = null;
    micStreamRef.current = null;
    scrStreamRef.current = null;

    // Update states
    setCameraReady(false);
    setMicReady(false);
    setScreenReady(false);
    setRecording(false);
    setIsRecordingAudio(false);
  };

  // Setup all recording streams
  const setupRecording = async () => {
    try {
      // Setup camera with video and audio
      const camStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      camStreamRef.current = camStream;
      setCameraReady(true);

      // Setup separate microphone stream for per-question audio recording
      const micStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      micStreamRef.current = micStream;
      setMicReady(true);

      // Setup screen recording
      const scrStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      scrStreamRef.current = scrStream;
      setScreenReady(true);

      // Handle manual screen share stop
      scrStream.getVideoTracks()[0].onended = () => {
        setScreenReady(false);
        alert("Screen sharing stopped. Please restart to continue.");
      };
    } catch (err) {
      console.warn("Recording setup failed:", err);
      alert("Camera, microphone, and screen access required to proceed.");
    }
  };

  // Set video source for preview immediately when camera is ready
  useEffect(() => {
    if (cameraReady && previewVideoRef.current && camStreamRef.current) {
      previewVideoRef.current.srcObject = camStreamRef.current;
    }
  }, [cameraReady]);

  // Start main recordings (camera and screen)
  const startRecording = () => {
    if (!cameraReady || !screenReady || !micReady) return;

    try {
      // Start camera recording
      camRecorderRef.current = new MediaRecorder(camStreamRef.current, {
        mimeType: "video/webm;codecs=vp9,opus",
      });
      camChunksRef.current = [];
      camRecorderRef.current.ondataavailable = (e) =>
        e.data.size && camChunksRef.current.push(e.data);
      camRecorderRef.current.start();

      // Start screen recording
      scrRecorderRef.current = new MediaRecorder(scrStreamRef.current, {
        mimeType: "video/webm;codecs=vp9,opus",
      });
      scrChunksRef.current = [];
      scrRecorderRef.current.ondataavailable = (e) =>
        e.data.size && scrChunksRef.current.push(e.data);
      scrRecorderRef.current.start();

      setRecording(true);
      setSetupComplete(true);
    } catch (err) {
      console.warn("Failed to start recording:", err);
      alert("Failed to start recording. Please try again.");
    }
  };

  // Start recording audio for current question (manual control)
  const startQuestionAudioRecording = () => {
    if (!micStreamRef.current || isRecordingAudio) return;

    try {
      questionAudioRecorderRef.current = new MediaRecorder(
        micStreamRef.current,
        {
          mimeType: "audio/webm;codecs=opus",
        },
      );
      questionAudioChunksRef.current = [];
      questionAudioRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size) questionAudioChunksRef.current.push(e.data);
      };
      questionAudioRecorderRef.current.start();
      setIsRecordingAudio(true);

      // Record start time
      setQuestionAudioStartTimes((prev) => ({
        ...prev,
        [currentQuestion]: Date.now(),
      }));
    } catch (err) {
      console.warn("Failed to start question audio recording:", err);
    }
  };

  // Stop recording audio for current question (manual control)
  const stopQuestionAudioRecording = () => {
    return new Promise((resolve) => {
      if (!questionAudioRecorderRef.current || !isRecordingAudio) {
        resolve(null);
        return;
      }

      questionAudioRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(questionAudioChunksRef.current, {
          type: "audio/webm",
        });
        const startTime = questionAudioStartTimes[currentQuestion];
        const duration = Date.now() - startTime;

        setQuestionAudioBlobs((prev) => ({
          ...prev,
          [currentQuestion]: {
            blob: audioBlob,
            duration: duration,
            timestamp: Date.now(),
          },
        }));

        setIsRecordingAudio(false);
        resolve(audioBlob);
      };

      questionAudioRecorderRef.current.stop();
    });
  };

  // Setup speech recognition
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)
    ) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          }
        }

        if (finalTranscript) {
          setCurrentAnswer((prev) => (prev + finalTranscript).trim());
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  // Set camera stream to interview video when setup completes
  useEffect(() => {
    if (setupComplete && camVideoRef.current && camStreamRef.current) {
      camVideoRef.current.srcObject = camStreamRef.current;
    }
  }, [setupComplete]);

  // Toggle voice input
  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in this browser");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.warn("Failed to start speech recognition:", err);
        alert("Failed to start voice recognition. Please try again.");
      }
    }
  };

  // Save answer (text only, audio is handled separately)
  const saveAnswer = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: {
        text: currentAnswer.trim(),
        method: inputMethod,
        timestamp: Date.now(),
        skipped: currentAnswer.trim() === "",
        hasAudio: !!questionAudioBlobs[currentQuestion],
      },
    }));

    setCurrentAnswer("");
  };

  // Skip question
  const skipQuestion = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: {
        text: "",
        method: inputMethod,
        timestamp: Date.now(),
        skipped: true,
        hasAudio: !!questionAudioBlobs[currentQuestion],
      },
    }));

    setCurrentAnswer("");
  };

  // Navigate to different question
  const goToQuestion = (questionIndex) => {
    if (questionIndex === currentQuestion) return;
    setCurrentQuestion(questionIndex);
    setCurrentAnswer(""); // Clear current answer when switching questions
  };

  // UPDATED: Stop all recordings with proper cleanup
  const stopAllRecordings = () => {
    return new Promise(async (resolve) => {
      // Stop current question audio if recording
      if (isRecordingAudio) {
        await stopQuestionAudioRecording();
      }

      let camDone = false;
      let scrDone = false;
      let camBlob, scrBlob;

      const checkComplete = () => {
        if (camDone && scrDone) {
          // IMPORTANT: Stop all streams after getting blobs
          stopAllStreams();
          resolve({ camBlob, scrBlob });
        }
      };

      // Stop camera recording
      if (
        camRecorderRef.current &&
        camRecorderRef.current.state !== "inactive"
      ) {
        camRecorderRef.current.onstop = () => {
          camBlob = new Blob(camChunksRef.current, { type: "video/webm" });
          camDone = true;
          checkComplete();
        };
        camRecorderRef.current.stop();
      } else {
        camBlob = new Blob(camChunksRef.current, { type: "video/webm" });
        camDone = true;
      }

      // Stop screen recording
      if (
        scrRecorderRef.current &&
        scrRecorderRef.current.state !== "inactive"
      ) {
        scrRecorderRef.current.onstop = () => {
          scrBlob = new Blob(scrChunksRef.current, { type: "video/webm" });
          scrDone = true;
          checkComplete();
        };
        scrRecorderRef.current.stop();
      } else {
        scrBlob = new Blob(scrChunksRef.current, { type: "video/webm" });
        scrDone = true;
      }

      // If all are already done
      if (camDone && scrDone) {
        checkComplete();
      }
    });
  };

  // Helper function to upload individual files
  async function upload(blob, type) {
    try {
      await fetch(`/api/upload?type=${type}&id=${id}`, {
        method: "POST",
        headers: { "content-type": blob.type || "application/octet-stream" },
        body: blob,
      });
      console.log(`✅ Uploaded ${type} successfully`);
    } catch (err) {
      console.error(`❌ Failed to upload ${type}:`, err);
      throw err;
    }
  }

  // Submit interview with proper cleanup
  const submitInterview = async () => {
    setIsSubmitting(true);

    try {
      // Stop all recordings and get blobs
      const { camBlob, scrBlob } = await stopAllRecordings();

      // Upload camera video
      if (camBlob && camBlob.size > 0) {
        await upload(camBlob, "camera");
      }

      // Upload screen video
      if (scrBlob && scrBlob.size > 0) {
        await upload(scrBlob, "screen");
      }

      // Upload each question's audio recording
      for (const questionIndex of Object.keys(questionAudioBlobs)) {
        const audioData = questionAudioBlobs[questionIndex];
        if (audioData && audioData.blob && audioData.blob.size > 0) {
          await upload(audioData.blob, `question-${questionIndex}-audio`);
        }
      }

      // Upload answers as JSON file
      const answersBlob = new Blob([JSON.stringify(answers, null, 2)], {
        type: "application/json",
      });
      await upload(answersBlob, "answers");

      // Upload metadata
      const metadata = {
        interviewId: id,
        timestamp: Date.now(),
        submittedAt: new Date().toISOString(),
        totalQuestions: interviewData.questions.length,
        answeredQuestions: Object.keys(answers).length,
        audioRecordings: Object.keys(questionAudioBlobs).length,
        answers: answers,
        questionAudioMetadata: Object.keys(questionAudioBlobs).reduce(
          (acc, qIndex) => {
            acc[qIndex] = {
              duration: questionAudioBlobs[qIndex].duration,
              timestamp: questionAudioBlobs[qIndex].timestamp,
            };
            return acc;
          },
          {},
        ),
      };

      const metadataBlob = new Blob([JSON.stringify(metadata, null, 2)], {
        type: "application/json",
      });
      await upload(metadataBlob, "metadata");

      console.log("Interview submitted successfully");
      router.push(`/result`);
    } catch (err) {
      console.warn("Submission error:", err);
      alert("Failed to submit interview. Please try again.");
    } finally {
      setIsSubmitting(false);
      setRecording(false);
    }
  };

  // End interview manually (like Google Meet's "End Meeting")
  const endInterview = () => {
    if (
      window.confirm(
        "Are you sure you want to end the interview? All recordings will be stopped and you will not be able to continue.",
      )
    ) {
      stopAllStreams();
      router.push(`/interview/${id}/ended`);
    }
  };

  // Cleanup streams on unmount
  useEffect(() => {
    return () => {
      stopAllStreams();
    };
  }, []);

  // Setup phase
  if (!setupComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50/30 flex items-center justify-center">
        <div className="max-w-2xl mx-auto p-8">
          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur-lg shadow-xl p-12 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              AI Interview Setup
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              {interviewData.title} • {interviewData.duration} minutes
            </p>

            {/* Setup steps */}
            <div className="space-y-6 mb-8">
              <div
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  cameraReady
                    ? "border-green-200 bg-green-50"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    cameraReady ? "bg-green-100" : "bg-slate-100"
                  }`}
                >
                  {cameraReady ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <Video className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-900">Camera Access</p>
                  <p className="text-sm text-slate-600">
                    Required for video recording
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  micReady
                    ? "border-green-200 bg-green-50"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    micReady ? "bg-green-100" : "bg-slate-100"
                  }`}
                >
                  {micReady ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <Mic className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-900">
                    Microphone Access
                  </p>
                  <p className="text-sm text-slate-600">
                    Required for audio recording
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  screenReady
                    ? "border-green-200 bg-green-50"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    screenReady ? "bg-green-100" : "bg-slate-100"
                  }`}
                >
                  {screenReady ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <ScreenShare className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-900">Screen Sharing</p>
                  <p className="text-sm text-slate-600">
                    Required for screen recording
                  </p>
                </div>
              </div>
            </div>

            {/* Input method selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Choose Your Response Method
              </h3>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setInputMethod("text")}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 transition-all ${
                    inputMethod === "text"
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200"
                  }`}
                >
                  <Type className="h-5 w-5" />
                  Type Answers
                </button>
                <button
                  onClick={() => setInputMethod("audio")}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 transition-all ${
                    inputMethod === "audio"
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200"
                  }`}
                >
                  <Mic className="h-5 w-5" />
                  Voice Answers
                </button>
              </div>
              <p className="text-sm text-slate-500 mt-2">
                You can record audio separately for each question
              </p>
            </div>

            {/* Action buttons */}
            <div className="space-y-4">
              {!cameraReady || !screenReady || !micReady ? (
                <button
                  onClick={setupRecording}
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg transition-all hover:from-indigo-700 hover:to-purple-700"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Settings className="h-5 w-5" />
                    Setup Camera, Mic & Screen
                  </div>
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  className="w-full rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all hover:from-green-700 hover:to-blue-700"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Play className="h-5 w-5" />
                    Start Interview & Recording
                  </div>
                </button>
              )}
            </div>

            {/* Camera preview */}
            {cameraReady && (
              <div className="mt-8">
                <video
                  ref={previewVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="mx-auto h-32 w-48 rounded-lg border-4 border-white object-cover shadow-lg"
                />
                <p className="text-sm text-slate-500 mt-2">Camera preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main interview interface
  const question = interviewData.questions[currentQuestion];
  const totalAnswered = Object.keys(answers).length;
  const currentQuestionAudio = questionAudioBlobs[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50/30 flex">
      {/* Webcam overlay */}
      <video
        ref={camVideoRef}
        autoPlay
        muted
        playsInline
        className="fixed bottom-6 right-6 z-50 h-32 w-44 rounded-lg border-4 border-white object-cover shadow-xl"
      />

      {/* Recording indicators with End Interview button */}
      <div className="fixed top-6 right-6 z-50 space-y-2">
        <div className="flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
          <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Video Recording
        </div>
        {isRecordingAudio && (
          <div className="flex items-center gap-2 rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            Audio Recording Q{currentQuestion + 1}
          </div>
        )}

        {/* End Interview Button - Like Google Meet */}
        <button
          onClick={endInterview}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-red-700 transition-all"
        >
          <X className="h-4 w-4" />
          End Interview
        </button>
      </div>

      {/* AI Avatar/Question Panel */}
      <div className="w-1/2 flex flex-col border-r border-slate-200/60 bg-white/80 backdrop-blur-sm">
        <div className="flex-grow flex flex-col justify-center p-12">
          {/* AI Avatar */}
          <div className="text-center mb-8">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 shadow-lg">
              <User className="h-12 w-12 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              AI Interviewer
            </h2>
            <p className="text-slate-600">Senior Technical Recruiter</p>
          </div>

          {/* Question */}
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                Question {currentQuestion + 1} of{" "}
                {interviewData.questions.length}
              </span>
              <span className="flex items-center gap-1 text-sm text-slate-600">
                <Clock className="h-4 w-4" />
                {question.timeLimit} min suggested
              </span>
            </div>

            <p className="text-lg leading-relaxed text-slate-800">
              {question.text}
            </p>
          </div>

          {/* Audio Recording Controls */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-white/50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-800">
                  Audio Recording
                </h4>
                <p className="text-xs text-slate-600">
                  {currentQuestionAudio
                    ? `Recorded ${Math.round(currentQuestionAudio.duration / 1000)}s ago`
                    : "No audio recorded for this question"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isRecordingAudio ? (
                  <button
                    onClick={startQuestionAudioRecording}
                    className="flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 transition-all"
                  >
                    <Mic className="h-4 w-4" />
                    Start Audio
                  </button>
                ) : (
                  <button
                    onClick={stopQuestionAudioRecording}
                    className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 transition-all animate-pulse"
                  >
                    <Square className="h-4 w-4" />
                    Stop Audio
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigation */}
          <div className="mt-8">
            <h4 className="mb-4 font-semibold text-slate-900 text-sm uppercase tracking-wide">
              Question Progress
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {interviewData.questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToQuestion(idx)}
                  className={`aspect-square rounded-lg border-2 transition-all text-sm font-semibold relative ${
                    idx === currentQuestion
                      ? "border-indigo-500 bg-indigo-500 text-white"
                      : answers[idx]
                        ? answers[idx].skipped
                          ? "border-yellow-500 bg-yellow-500 text-white"
                          : "border-green-500 bg-green-500 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200"
                  }`}
                >
                  {idx + 1}
                  {questionAudioBlobs[idx] && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-500 flex gap-4">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded"></div>
                Answered
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-yellow-500 rounded"></div>
                Skipped
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded"></div>
                Has Audio
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Answer Panel */}
      <div className="w-1/2 flex flex-col bg-white">
        {/* Header */}
        <div className="border-b border-slate-200/60 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Your Response</h3>

            {/* Input method toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setInputMethod("text")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  inputMethod === "text"
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Type className="h-4 w-4" />
                Text
              </button>
              <button
                onClick={() => setInputMethod("audio")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  inputMethod === "audio"
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Mic className="h-4 w-4" />
                Voice
              </button>
            </div>
          </div>
        </div>

        {/* Answer Input */}
        <div className="flex-grow flex flex-col p-6">
          {inputMethod === "text" ? (
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here... Use the audio controls above to record your voice response."
              className="flex-grow w-full rounded-xl border border-slate-200 p-4 text-slate-800 placeholder-slate-400 resize-none focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          ) : (
            <div className="flex-grow flex flex-col">
              <div className="flex-grow rounded-xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center justify-center h-full">
                  <button
                    onClick={toggleVoiceInput}
                    className={`flex h-20 w-20 items-center justify-center rounded-full transition-all ${
                      isListening
                        ? "bg-red-500 text-white animate-pulse"
                        : "bg-indigo-500 text-white hover:bg-indigo-600"
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="h-8 w-8" />
                    ) : (
                      <Mic className="h-8 w-8" />
                    )}
                  </button>
                </div>
                <p className="text-center text-sm text-slate-600 mt-4">
                  {isListening
                    ? "Listening... Speak now"
                    : "Click to start voice-to-text"}
                </p>
                <p className="text-center text-xs text-slate-500 mt-2">
                  Use audio controls above to record your voice response
                </p>
              </div>

              {currentAnswer && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-medium text-slate-700 mb-2">
                    Transcribed:
                  </p>
                  <p className="text-slate-800">{currentAnswer}</p>
                </div>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-6 space-y-4">
            <div className="flex gap-4">
              <button
                onClick={saveAnswer}
                className="flex-grow rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:from-indigo-700 hover:to-purple-700"
              >
                <div className="flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" />
                  {currentAnswer.trim() ? "Save Answer" : "Save as Blank"}
                </div>
              </button>

              <button
                onClick={skipQuestion}
                className="rounded-xl border-2 border-slate-200 bg-white px-6 py-3 font-semibold text-slate-600 transition-all hover:border-yellow-300 hover:bg-yellow-50 hover:text-yellow-700"
              >
                <div className="flex items-center justify-center gap-2">
                  <SkipForward className="h-4 w-4" />
                  Skip
                </div>
              </button>
            </div>

            {/* Submit Interview Button */}
            <button
              onClick={submitInterview}
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4 font-bold text-white shadow-xl transition-all hover:from-green-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting & Stopping Recording...
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    Submit & End Interview ({totalAnswered} answers •{" "}
                    {Object.keys(questionAudioBlobs).length} audio files)
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Answer status and stats */}
          <div className="mt-4 space-y-2">
            {answers[currentQuestion] && (
              <div
                className={`rounded-lg border p-3 ${
                  answers[currentQuestion].skipped
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-center gap-2 text-sm">
                  {answers[currentQuestion].skipped ? (
                    <>
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <span className="text-yellow-700">Question skipped</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-green-700">
                        {answers[currentQuestion].text
                          ? "Answer saved"
                          : "Saved as blank"}
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="text-center text-sm text-slate-500">
              Text: {totalAnswered}/{interviewData.questions.length} • Audio:{" "}
              {Object.keys(questionAudioBlobs).length}/
              {interviewData.questions.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
