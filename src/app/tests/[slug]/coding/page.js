"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  Play,
  RotateCcw,
  ListChecks,
  ChevronRight,
  Search,
  FileCode2,
  Terminal,
  BookOpen,
  Clock,
  ThumbsUp,
  MessageSquare,
  Star,
  BarChart3,
  Settings,
  ChevronLeft,
  Bookmark,
} from "lucide-react";

// Dynamic import to prevent SSR issues
const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center">
      Loading editor...
    </div>
  ),
});

export default function LeetCodePage() {
  // Sample problems data
  const problems = useMemo(
    () => [
      {
        id: "two-sum",
        title: "1. Two Sum",
        difficulty: "Easy",
        href: "/problems/two-sum",
        tags: ["Array", "Hash Table"],
        acceptance: "54.1%",
        likes: 28842,
        dislikes: 932,
        description:
          "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        examples: [
          {
            input: "nums = [2,7,11,15], target = 9",
            output: "[0,1]",
            explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
          },
          {
            input: "nums = [3,2,4], target = 6",
            output: "[1,2]",
            explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
          },
        ],
        constraints: [
          "2 <= nums.length <= 10^4",
          "-10^9 <= nums[i] <= 10^9",
          "-10^9 <= target <= 10^9",
          "Only one valid answer exists.",
        ],
        starterCode: {
          javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {

};`,
          python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        `,
          cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

    }
};`,
        },
      },
      // ... add more problems
    ],
    [],
  );

  const [selectedId, setSelectedId] = useState(problems[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const selected = problems.find((p) => p.id === selectedId);

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(selected?.starterCode?.[language] || "");
  const [output, setOutput] = useState("");
  const [activeTab, setActiveTab] = useState("description");
  const [showProblemList, setShowProblemList] = useState(false);

  const difficulties = {
    Easy: "text-emerald-600 bg-emerald-50 border-emerald-200",
    Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
    Hard: "text-red-600 bg-red-50 border-red-200",
  };

  const languageMap = {
    javascript: "javascript",
    python: "python",
    cpp: "cpp",
  };

  const filteredProblems = useMemo(() => {
    if (!searchQuery) return problems;
    return problems.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
    );
  }, [problems, searchQuery]);

  const switchProblem = (id) => {
    const p = problems.find((x) => x.id === id);
    setSelectedId(id);
    setCode(p?.starterCode?.[language] || "");
    setOutput("");
    setActiveTab("description");
  };

  const runCode = () => {
    setOutput(
      `Running ${selected.title}\n` +
        `Language: ${language}\n` +
        `\n--- Test Case 1 ---\n` +
        `Input: ${selected.examples[0].input}\n` +
        `Expected Output: ${selected.examples[0].output}\n` +
        `Your Output: ${selected.examples[0].output}\n` +
        `Status: ✅ Passed\n` +
        `\n--- Summary ---\n` +
        `Runtime: 76 ms\n` +
        `Memory Usage: 42.3 MB`,
    );
  };

  const resetCode = () => {
    setCode(selected?.starterCode?.[language] || "");
    setOutput("");
  };

  const submitCode = () => {
    setOutput(
      `Submitting ${selected.title}...\n` +
        `\n✅ All test cases passed!\n` +
        `\n--- Results ---\n` +
        `Status: Accepted\n` +
        `Runtime: 68 ms, faster than 85.2% of solutions\n` +
        `Memory Usage: 44.1 MB, less than 72.4% of solutions\n` +
        `\n🎉 Congratulations! Your solution has been accepted.`,
    );
  };

  // Update code when language changes
  useEffect(() => {
    if (selected?.starterCode?.[language]) {
      setCode(selected.starterCode[language]);
    }
  }, [language, selected]);

  // Monaco Editor configuration
  const editorOptions = {
    fontSize: 15,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 2,
    insertSpaces: true,
    wordWrap: "on",
    lineNumbers: "on",
    folding: true,
    padding: { top: 16, bottom: 16 },
    // Disable problematic features
    quickSuggestions: false,
    parameterHints: { enabled: false },
    suggestOnTriggerCharacters: false,
    acceptSuggestionOnEnter: "off",
    tabCompletion: "off",
    wordBasedSuggestions: false,
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Sidebar - Problems List */}
      <div
        className={`${showProblemList ? "w-80" : "w-12"} border-r border-gray-200 bg-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-3 border-b border-gray-200">
          <button
            onClick={() => setShowProblemList(!showProblemList)}
            className="flex items-center justify-center w-full h-8 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
          >
            {showProblemList ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ListChecks className="h-5 w-5" />
            )}
          </button>
        </div>

        {showProblemList && (
          <>
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <ListChecks className="h-5 w-5 text-gray-700" />
                <span className="font-semibold text-gray-900">Problems</span>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search problems..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-2 space-y-1">
                {filteredProblems.map((p) => {
                  const active = p.id === selectedId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => switchProblem(p.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        active
                          ? "bg-blue-50 border border-blue-200 text-blue-900"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-sm font-medium truncate pr-2">
                          {p.title}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded border font-medium shrink-0 ${
                            difficulties[p.difficulty] ||
                            "text-gray-600 bg-gray-50 border-gray-200"
                          }`}
                        >
                          {p.difficulty}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mb-1">
                        {p.acceptance} acceptance
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <ThumbsUp className="h-3 w-3" />
                        <span>{p.likes}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Problem Description Panel */}
        <div className="w-1/2 border-r border-gray-200 flex flex-col bg-white">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">
                {selected.title}
              </h1>
              <div className="flex items-center gap-3">
                <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bookmark className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  <Star className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <span
                className={`px-3 py-1 rounded-lg border font-medium ${
                  difficulties[selected.difficulty] ||
                  "text-gray-600 bg-gray-50 border-gray-200"
                }`}
              >
                {selected.difficulty}
              </span>
              <div className="flex items-center gap-1 text-gray-600">
                <ThumbsUp className="h-4 w-4" />
                <span>{selected.likes}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <MessageSquare className="h-4 w-4" />
                <span>Discuss</span>
              </div>
              <div className="text-gray-600">
                Acceptance: {selected.acceptance}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="px-6 border-b border-gray-200">
            <div className="flex space-x-6">
              {["description", "editorial", "solutions", "submissions"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                      activeTab === tab
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 px-6 py-6 overflow-y-auto">
            {activeTab === "description" && (
              <div className="space-y-6">
                <div>
                  <p className="text-gray-700 text-base leading-relaxed whitespace-pre-line">
                    {selected.description}
                  </p>
                </div>

                {/* Examples - FIXED VERSION */}
                <div className="space-y-4">
                  {selected.examples.map((example, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="font-semibold text-gray-900 mb-3">
                        Example {idx + 1}:
                      </div>
                      <div className="space-y-3">
                        <div>
                          <span className="font-bold text-gray-800 text-sm">
                            Input:{" "}
                          </span>
                          <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900 font-mono">
                            {example.input}
                          </code>
                        </div>
                        <div>
                          <span className="font-bold text-gray-800 text-sm">
                            Output:{" "}
                          </span>
                          <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900 font-mono">
                            {example.output}
                          </code>
                        </div>
                        {example.explanation && (
                          <div>
                            <span className="font-bold text-gray-800 text-sm">
                              Explanation:{" "}
                            </span>
                            <span className="text-gray-700 text-sm">
                              {example.explanation}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Constraints:
                  </h3>
                  <ul className="space-y-1">
                    {selected.constraints.map((constraint, idx) => (
                      <li key={idx} className="text-gray-600 text-sm">
                        •{" "}
                        <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">
                          {constraint}
                        </code>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Topics:</h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "editorial" && (
              <div className="text-center py-12 text-gray-500">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>Official editorial coming soon...</p>
              </div>
            )}
          </div>
        </div>

        {/* Code Editor Panel */}
        <div className="w-1/2 flex flex-col bg-white">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-200 text-gray-950 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python3</option>
                  <option value="cpp">C++</option>
                </select>

                <div className="flex items-center gap-2">
                  <button
                    onClick={resetCode}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-900 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>

                  <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                </div>
              </div>

              <div className="text-sm text-gray-500">Auto-saved</div>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1">
            <Editor
              height="100%"
              language={languageMap[language]}
              value={code}
              onChange={(value) => setCode(value || "")}
              theme="light"
              options={editorOptions}
              onMount={(editor) => {
                // Configure Monaco environment for Next.js
                if (typeof window !== "undefined") {
                  // Disable TypeScript services that cause issues
                  window.MonacoEnvironment = {
                    getWorkerUrl: function (moduleId, label) {
                      if (label === "json")
                        return "_next/static/json.worker.js";
                      if (label === "css") return "_next/static/css.worker.js";
                      if (label === "html")
                        return "_next/static/html.worker.js";
                      if (label === "typescript" || label === "javascript")
                        return "_next/static/ts.worker.js";
                      return "_next/static/editor.worker.js";
                    },
                  };
                }
              }}
            />
          </div>

          {/* Action Buttons */}
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={runCode}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Play className="h-4 w-4" />
                  Run
                </button>

                <button
                  onClick={submitCode}
                  className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Submit
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="h-4 w-4" />
                Last run: 2 min ago
              </div>
            </div>
          </div>

          {/* Console Output */}
          {output && (
            <div className="border-t border-gray-200 bg-gray-50">
              <div className="px-6 py-3 border-b border-gray-200">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Terminal className="h-4 w-4" />
                  Console
                </div>
              </div>
              <div className="px-6 py-4 max-h-48 overflow-y-auto">
                <pre className="text-sm text-gray-800 font-mono whitespace-pre-wrap">
                  {output}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
