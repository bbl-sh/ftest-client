/* app/assessment/[id]/page.jsx */
"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Play,
  StopCircle,
  Upload,
  Timer,
  Video,
  ScreenShare,
  ChevronRight,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const ASSESSMENT_DATA = {
  title: "Build a Counter Component",
  description: `
    <div class="space-y-4">
      <p class="text-slate-700">Create a React counter component with the following functionality:</p>
      <ul class="list-disc ml-6 space-y-2 text-slate-600">
        <li>Display the current count starting from 0</li>
        <li>Increment button that increases count by 1</li>
        <li>Decrement button that decreases count by 1</li>
        <li>Count should never go below 0</li>
        <li>Use React hooks (useState)</li>
      </ul>
      <div class="bg-blue-50 p-4 rounded-lg">
        <h4 class="font-semibold text-blue-800 mb-2">Requirements:</h4>
        <p class="text-blue-700 text-sm">Export your component as default export. The component should be self-contained and functional.</p>
      </div>
    </div>
  `,
  testCases: [
    {
      id: 1,
      name: "Initial State",
      description: "Component should start with count = 0",
      input: "Component mounts",
      expected: "Display shows 0",
      status: "pending", // pending, passed, failed
    },
    {
      id: 2,
      name: "Increment Functionality",
      description: "Clicking increment should increase count",
      input: "Click increment button 3 times",
      expected: "Display shows 3",
      status: "pending",
    },
    {
      id: 3,
      name: "Decrement Functionality",
      description: "Clicking decrement should decrease count",
      input: "Start at 5, click decrement 2 times",
      expected: "Display shows 3",
      status: "pending",
    },
    {
      id: 4,
      name: "Negative Prevention",
      description: "Count should not go below 0",
      input: "Start at 0, click decrement 3 times",
      expected: "Display still shows 0",
      status: "pending",
    },
    {
      id: 5,
      name: "Multiple Operations",
      description: "Mixed increment/decrement operations",
      input: "Increment 5 times, decrement 2 times",
      expected: "Display shows 3",
      status: "pending",
    },
  ],
  starter: `import React, { useState } from 'react';

export default function Counter() {
  // Your code here

  return (
    <div>
      {/* Your JSX here */}
    </div>
  );
}`,
};

export default function Assessment() {
  const { id } = useParams();
  const router = useRouter();

  /* refs */
  const camVideoRef = useRef(null);
  const camStreamRef = useRef(null);
  const scrStreamRef = useRef(null);
  const camRecorderRef = useRef(null);
  const scrRecorderRef = useRef(null);
  const camChunksRef = useRef([]);
  const scrChunksRef = useRef([]);

  /* state */
  const [started, setStarted] = useState(false);
  const [record, setRecord] = useState(false);
  const [camOK, setCamOK] = useState(false);
  const [shareOK, setShareOK] = useState(false);
  const [timer, setTimer] = useState(0);
  const [code, setCode] = useState(ASSESSMENT_DATA.starter);
  const [consoleMsg, setMsg] = useState("🚀 Ready to run your code...");
  const [activeTab, setActiveTab] = useState("description");
  const [testResults, setTestResults] = useState(ASSESSMENT_DATA.testCases);

  const clock = new Date(timer * 1_000).toISOString().substring(11, 19);

  /* timer */
  useEffect(() => {
    const t = setInterval(() => started && setTimer((s) => s + 1), 1_000);
    return () => clearInterval(t);
  }, [started]);

  /* start recording */
  async function handleStart() {
    try {
      /* camera */
      const camStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      camStreamRef.current = camStream;
      camVideoRef.current.srcObject = camStream;
      setCamOK(true);

      camRecorderRef.current = new MediaRecorder(camStream, {
        mimeType: "video/webm;codecs=vp9,opus",
      });
      camChunksRef.current = [];
      camRecorderRef.current.ondataavailable = (e) =>
        e.data.size && camChunksRef.current.push(e.data);
      camRecorderRef.current.start();

      /* screen */
      const scrStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      scrStreamRef.current = scrStream;
      setShareOK(true);

      scrRecorderRef.current = new MediaRecorder(scrStream, {
        mimeType: "video/webm;codecs=vp9,opus",
      });
      scrChunksRef.current = [];
      scrRecorderRef.current.ondataavailable = (e) =>
        e.data.size && scrChunksRef.current.push(e.data);
      scrRecorderRef.current.start();

      /* handle user stopping screen share manually */
      scrStream.getVideoTracks()[0].onended = () => {
        setShareOK(false);
        setRecord(false);
      };

      setStarted(true);
      setRecord(true);
    } catch (err) {
      alert("Camera or screen permission denied.");
      console.error(err);
    }
  }

  /* properly stop all streams and recorders */
  function stopAllRecording() {
    return new Promise((resolve) => {
      let camDone = false;
      let scrDone = false;
      let camBlob, scrBlob;

      const finish = () => {
        if (camDone && scrDone) {
          // Stop all media tracks
          if (camStreamRef.current) {
            camStreamRef.current.getTracks().forEach((track) => track.stop());
          }
          if (scrStreamRef.current) {
            scrStreamRef.current.getTracks().forEach((track) => track.stop());
          }

          setCamOK(false);
          setShareOK(false);
          setRecord(false);

          resolve({ camBlob, scrBlob });
        }
      };

      if (
        camRecorderRef.current &&
        camRecorderRef.current.state !== "inactive"
      ) {
        camRecorderRef.current.onstop = () => {
          camBlob = new Blob(camChunksRef.current, { type: "video/webm" });
          camDone = true;
          finish();
        };
        camRecorderRef.current.stop();
      } else {
        camBlob = new Blob(camChunksRef.current, { type: "video/webm" });
        camDone = true;
      }

      if (
        scrRecorderRef.current &&
        scrRecorderRef.current.state !== "inactive"
      ) {
        scrRecorderRef.current.onstop = () => {
          scrBlob = new Blob(scrChunksRef.current, { type: "video/webm" });
          scrDone = true;
          finish();
        };
        scrRecorderRef.current.stop();
      } else {
        scrBlob = new Blob(scrChunksRef.current, { type: "video/webm" });
        scrDone = true;
      }

      // If both are already done
      if (camDone && scrDone) finish();
    });
  }

  /* upload helper */
  async function upload(blob, type) {
    await fetch(`/api/upload?type=${type}&id=${id}`, {
      method: "POST",
      headers: { "content-type": "video/webm" },
      body: blob,
    });
  }

  /* run code with mock test results */
  const runCode = () => {
    setMsg("⏳ Running tests...");

    setTimeout(() => {
      // Mock test execution
      const mockResults = testResults.map((test, index) => ({
        ...test,
        status:
          Math.random() > 0.3
            ? "passed"
            : index === 0
              ? "passed"
              : Math.random() > 0.5
                ? "failed"
                : "passed",
      }));

      setTestResults(mockResults);
      const passed = mockResults.filter((t) => t.status === "passed").length;
      const total = mockResults.length;
      setMsg(`✅ Tests completed: ${passed}/${total} passed`);
    }, 2000);
  };

  /* submit */
  async function handleSubmit() {
    if (!started) return;

    const { camBlob, scrBlob } = await stopAllRecording();

    await Promise.all([upload(camBlob, "camera"), upload(scrBlob, "screen")]);

    router.push(`/result`);
  }

  /* render test case status */
  const getStatusIcon = (status) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "passed":
        return "bg-green-50 border-green-200";
      case "failed":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50/30">
      {/* Start Modal */}
      {!started && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/80 backdrop-blur-sm">
          <div className="rounded-xl bg-white p-8 shadow-lg text-center max-w-md">
            <h2 className="mb-4 text-2xl font-bold text-slate-800">
              Start Assessment
            </h2>
            <p className="mb-6 text-slate-600">
              This assessment requires camera and screen recording for security
              purposes. Click start to begin recording and access the coding
              environment.
            </p>
            <button
              onClick={handleStart}
              className="rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-semibold text-white shadow hover:brightness-110"
            >
              Start Assessment
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b border-slate-200/60 bg-white/80 px-6 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <h1 className="text-lg font-extrabold text-slate-800">
            React Counter Challenge
          </h1>
          <span className="text-sm text-slate-500">#{id}</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="flex items-center gap-2 font-medium text-yellow-600">
            <Timer className="h-5 w-5" />
            {clock}
          </span>
          <span
            className={`hidden md:flex items-center gap-2 ${camOK ? "text-green-600" : "text-red-600"}`}
          >
            <Video className="h-5 w-5" />
            {camOK ? "Camera ON" : "Camera OFF"}
          </span>
          <span
            className={`hidden md:flex items-center gap-2 ${shareOK ? "text-green-600" : "text-slate-500"}`}
          >
            <ScreenShare className="h-5 w-5" />
            {shareOK ? "Recording" : "Not Recording"}
          </span>
        </div>
      </header>

      <main className="grid flex-grow grid-cols-1 gap-4 p-4 lg:grid-cols-12 overflow-hidden">
        {/* Webcam overlay */}
        <video
          ref={camVideoRef}
          autoPlay
          muted
          playsInline
          className="fixed bottom-5 right-5 z-50 h-32 w-44 rounded-lg border-4 border-white object-cover shadow-xl"
        />

        {/* Left Panel: Problem & Test Cases */}
        <section className="lg:col-span-5 flex flex-col rounded-xl border border-white/70 bg-white/90 backdrop-blur-lg shadow-lg overflow-hidden">
          {/* Tabs */}
          <nav className="flex border-b border-slate-200/60">
            {[
              { key: "description", label: "Problem" },
              { key: "testcases", label: "Test Cases" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 px-4 py-3 text-sm font-semibold transition
                  ${
                    activeTab === tab.key
                      ? "bg-white text-blue-600 shadow border-b-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex-grow overflow-y-auto">
            {activeTab === "description" ? (
              <div className="p-6">
                <h2 className="mb-4 text-xl font-bold text-slate-900">
                  {ASSESSMENT_DATA.title}
                </h2>
                <div
                  dangerouslySetInnerHTML={{
                    __html: ASSESSMENT_DATA.description,
                  }}
                />
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-800">
                    Test Cases
                  </h3>
                  <div className="text-sm text-slate-500">
                    {testResults.filter((t) => t.status === "passed").length} /{" "}
                    {testResults.length} passed
                  </div>
                </div>

                {testResults.map((test) => (
                  <div
                    key={test.id}
                    className={`rounded-lg border p-4 ${getStatusColor(test.status)}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          {getStatusIcon(test.status)}
                          <span className="font-medium text-slate-800">
                            {test.name}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          {test.description}
                        </p>
                        <div className="grid grid-cols-1 gap-2 text-xs">
                          <div>
                            <span className="font-medium text-slate-700">
                              Input:{" "}
                            </span>
                            <span className="text-slate-600">{test.input}</span>
                          </div>
                          <div>
                            <span className="font-medium text-slate-700">
                              Expected:{" "}
                            </span>
                            <span className="text-slate-600">
                              {test.expected}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right Panel: Code Editor */}
        <section className="lg:col-span-7 flex flex-col rounded-xl border border-white/70 bg-slate-900 backdrop-blur-lg shadow-lg overflow-hidden">
          {/* Editor Header */}
          <div className="flex items-center justify-between border-b border-slate-700 bg-slate-800/60 p-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-slate-700 rounded text-xs font-medium text-white">
                JavaScript
              </span>
              <span className="text-xs text-slate-400">Counter.jsx</span>
            </div>
            <div className="text-xs text-slate-400">React Component</div>
          </div>

          {/* Monaco Editor */}
          <Editor
            theme="vs-dark"
            defaultLanguage="javascript"
            value={code}
            onChange={(v) => setCode(v)}
            height="60%"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              wordWrap: "on",
            }}
          />

          {/* Console */}
          <div className="flex flex-col border-t border-slate-700 bg-slate-800/50">
            <div className="flex items-center justify-between border-b border-slate-700 px-3 py-2">
              <span className="text-xs font-semibold text-slate-300">
                Test Results
              </span>
              <button
                onClick={runCode}
                className="text-xs text-blue-400 hover:text-blue-300"
              >
                Run Tests
              </button>
            </div>
            <div className="flex-grow overflow-y-auto p-3">
              <pre className="text-xs text-slate-300 whitespace-pre-wrap">
                {consoleMsg}
              </pre>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between border-t border-slate-700 bg-slate-900 p-3">
            <div className="flex items-center gap-2">
              {record ? (
                <span className="flex items-center gap-2 text-xs text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  Recording Active
                </span>
              ) : started ? (
                <span className="text-xs text-slate-400">
                  Recording Stopped
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              {record && (
                <button
                  onClick={stopAllRecording}
                  className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-red-700"
                >
                  <StopCircle className="h-4 w-4" />
                  Stop Recording
                </button>
              )}

              <button
                onClick={runCode}
                className="flex items-center gap-2 rounded-lg bg-slate-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-500"
              >
                <Play className="h-4 w-4" />
                Run Tests
              </button>

              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-110"
              >
                <Upload className="h-4 w-4" />
                Submit
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
