
import { useState, useRef, useEffect } from "react";
import LearningCenter from "./LearningCenter.jsx";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  ArrowUpDown,
  Play,
  Shuffle,
  RotateCcw,
  BarChart3,
  BookOpen,
  History,
  Trophy,
  LayoutDashboard,
  Code2,
  Clock,
  Pause,
} from "lucide-react";

import { bubbleSort } from "./algorithms/bubbleSort.js";
import { selectionSort } from "./algorithms/selectionSort.js";
import { insertionSort } from "./algorithms/insertionSort.js";
import { mergeSort } from "./algorithms/mergeSort.js";
import { quickSort } from "./algorithms/quickSort.js";
import { heapSort } from "./algorithms/heapSort.js";

import "./App.css";

const complexityData = {
  "Bubble Sort": {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Selection Sort": {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Insertion Sort": {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Merge Sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
  },
  "Quick Sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n) avg.",
  },
  "Heap Sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
  },
};

const algorithms = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
};

const algorithmNames = {
  bubble: "Bubble Sort",
  selection: "Selection Sort",
  insertion: "Insertion Sort",
  merge: "Merge Sort",
  quick: "Quick Sort",
  heap: "Heap Sort",
};

function App() {
  // Random array generator
  const createRandomArray = (size = 25) =>
    Array.from(
      { length: size },
      () => Math.floor(Math.random() * 90) + 10
    );

  // Dashboard states
  const [arraySize, setArraySize] = useState(25);
  const [array, setArray] = useState(() => createRandomArray(25));
  const [algorithm, setAlgorithm] = useState("Bubble Sort");
  const [speed, setSpeed] = useState(50);
  const [currentPair, setCurrentPair] = useState([]);
  const [sorted, setSorted] = useState(false);
  const [isSorting, setIsSorting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);

  // Battle Mode states
  const [battleAlgorithm1, setBattleAlgorithm1] = useState("bubble");
  const [battleAlgorithm2, setBattleAlgorithm2] = useState("quick");
  const [battleResult, setBattleResult] = useState(null);
  const [isBattleRunning, setIsBattleRunning] = useState(false);

  // Navigation state
  const [activePage, setActivePage] = useState("dashboard");

  // Load sorting history from LocalStorage
  const [sortingHistory, setSortingHistory] = useState(() => {
    try {
      const savedHistory = localStorage.getItem("sortmasterHistory");
      const parsedHistory = savedHistory
        ? JSON.parse(savedHistory)
        : [];

      return Array.isArray(parsedHistory) ? parsedHistory : [];
    } catch (error) {
      console.error("Error loading sorting history:", error);
      return [];
    }
  });

  // Automatically save sorting history to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        "sortmasterHistory",
        JSON.stringify(sortingHistory)
      );
    } catch (error) {
      console.error("Error saving sorting history:", error);
    }
  }, [sortingHistory]);

  // Refs
  const pauseRef = useRef(false);
  const stopRef = useRef(false);
  const originalArrayRef = useRef([...array]);

  const delay = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const complexity = complexityData[algorithm];

  // Generate new array
  const generateArray = () => {
    stopRef.current = true;
    pauseRef.current = false;

    const newArray = createRandomArray(arraySize);

    originalArrayRef.current = [...newArray];

    setArray(newArray);
    setCurrentPair([]);
    setSorted(false);
    setComparisons(0);
    setSwaps(0);
    setIsSorting(false);
    setIsPaused(false);
    setBattleResult(null);
  };

  // Change array size
  const handleArraySizeChange = (e) => {
    const size = Number(e.target.value);

    stopRef.current = true;
    pauseRef.current = false;

    setArraySize(size);

    const newArray = createRandomArray(size);

    originalArrayRef.current = [...newArray];

    setArray(newArray);
    setCurrentPair([]);
    setSorted(false);
    setComparisons(0);
    setSwaps(0);
    setIsSorting(false);
    setIsPaused(false);
    setBattleResult(null);
  };

  // Start sorting
  const startSorting = async () => {
    if (isSorting || sorted || isBattleRunning) return;

    stopRef.current = false;
    pauseRef.current = false;

    setIsSorting(true);
    setIsPaused(false);
    setComparisons(0);
    setSwaps(0);
    setSorted(false);

    let steps = [];

    switch (algorithm) {
      case "Bubble Sort":
        steps = bubbleSort(array);
        break;

      case "Selection Sort":
        steps = selectionSort(array);
        break;

      case "Insertion Sort":
        steps = insertionSort(array);
        break;

      case "Merge Sort":
        steps = mergeSort(array);
        break;

      case "Quick Sort":
        steps = quickSort(array);
        break;

      case "Heap Sort":
        steps = heapSort(array);
        break;

      default:
        steps = bubbleSort(array);
    }

    let comparisonCount = 0;
    let swapCount = 0;

    for (const step of steps) {
      while (pauseRef.current && !stopRef.current) {
        await delay(100);
      }

      if (stopRef.current) return;

      setArray(step.array);
      setCurrentPair(step.comparing || []);

      if (step.swapped) {
        swapCount++;
        setSwaps(swapCount);
      } else {
        comparisonCount++;
        setComparisons(comparisonCount);
      }

      await delay(1010 - speed * 10);
    }

    if (stopRef.current) return;

    setCurrentPair([]);
    setSorted(true);
    setIsSorting(false);
    setIsPaused(false);

    // Save completed sorting session
    setSortingHistory((previousHistory) => [
      {
        id: Date.now(),
        algorithm,
        arraySize: array.length,
        comparisons: comparisonCount,
        swaps: swapCount,
        status: "Completed",
        date: new Date().toLocaleString(),
      },
      ...previousHistory,
    ]);
  };

  // Pause / Resume
  const togglePause = () => {
    pauseRef.current = !pauseRef.current;
    setIsPaused(pauseRef.current);
  };

  // Reset sorting
  const resetSorting = () => {
    stopRef.current = true;
    pauseRef.current = false;

    const originalArray = [...originalArrayRef.current];

    setArray(originalArray);
    setCurrentPair([]);
    setSorted(false);
    setComparisons(0);
    setSwaps(0);
    setIsSorting(false);
    setIsPaused(false);
  };

  // Battle Mode
  const runBattle = () => {
    if (
      isBattleRunning ||
      isSorting ||
      battleAlgorithm1 === battleAlgorithm2
    ) {
      return;
    }

    const originalArray = [...array];

    setIsBattleRunning(true);
    setBattleResult(null);

    const runAlgorithm = (algorithmFunction) => {
      const startTime = performance.now();

      const steps = algorithmFunction([...originalArray]);

      const endTime = performance.now();

      return {
        time: (endTime - startTime).toFixed(3),
        steps: steps.length,
      };
    };

    const result1 = runAlgorithm(algorithms[battleAlgorithm1]);
    const result2 = runAlgorithm(algorithms[battleAlgorithm2]);

    setBattleResult({
      algorithm1: result1,
      algorithm2: result2,
      winner:
        Number(result1.time) < Number(result2.time)
          ? battleAlgorithm1
          : Number(result2.time) < Number(result1.time)
            ? battleAlgorithm2
            : "Tie",
    });

    setIsBattleRunning(false);
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ArrowUpDown />
          </div>

          <h2>SortMaster</h2>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          <a
            className={`nav-item ${
              activePage === "dashboard" ? "active" : ""
            }`}
            onClick={() => setActivePage("dashboard")}
          >
            <LayoutDashboard /> Dashboard
          </a>

          <a
            className={`nav-item ${
              activePage === "analysis" ? "active" : ""
            }`}
            onClick={() => setActivePage("analysis")}
          >
            <BarChart3 /> Analysis
          </a>

          <a
            className={`nav-item ${
              activePage === "battle" ? "active" : ""
            }`}
            onClick={() => setActivePage("battle")}
          >
            <Trophy /> Battle Mode
          </a>

          <a
            className={`nav-item ${
              activePage === "learning" ? "active" : ""
            }`}
            onClick={() => setActivePage("learning")}
          >
            <BookOpen /> Learning
          </a>

          <a
            className={`nav-item ${
              activePage === "history" ? "active" : ""
            }`}
            onClick={() => setActivePage("history")}
          >
            <History /> History
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">S</div>

          <div>
            <strong>SortMaster</strong>
            <small>Sorting Visualizer</small>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <header className="topbar">
              <div>
                <p className="welcome">ALGORITHM VISUALIZATION</p>
                <h1>Dashboard</h1>
              </div>

              <div className="status">
                <span className="status-dot"></span>

                {sorted
                  ? "Sorting completed"
                  : isPaused
                    ? "Paused"
                    : isSorting
                      ? "Sorting..."
                      : "Ready to sort"}
              </div>
            </header>

            <section className="intro">
              <div>
                <span className="eyebrow">
                  LEARN • VISUALIZE • ANALYZE
                </span>

                <h2>Understand sorting, visually.</h2>

                <p>
                  Explore sorting algorithms through interactive animations.
                </p>
              </div>

              <div className="intro-icon">
                <ArrowUpDown size={48} />
              </div>
            </section>

            {/* STATISTICS */}
            <section className="stats-grid">
              <div className="stat-card">
                <span>Array Size</span>
                <h2>{array.length}</h2>
                <small>Elements to sort</small>
              </div>

              <div className="stat-card">
                <span>Comparisons</span>
                <h2>{comparisons}</h2>
                <small>Elements compared</small>
              </div>

              <div className="stat-card">
                <span>Swaps / Writes</span>
                <h2>{swaps}</h2>
                <small>Array modifications</small>
              </div>

              <div className="stat-card">
                <span>Worst Time</span>
                <h2>{complexity.worst}</h2>
                <small>{algorithm}</small>
              </div>
            </section>

            {/* SORTING VISUALIZER */}
            <section className="workspace">
              <div className="section-heading">
                <div>
                  <h2>Sorting Visualizer</h2>

                  <p>
                    Watch the algorithm compare and arrange elements.
                  </p>
                </div>

                <button
                  className="secondary-btn"
                  onClick={generateArray}
                  disabled={isSorting || isBattleRunning}
                >
                  <Shuffle size={16} />
                  Generate Array
                </button>
              </div>

              <div className="controls">
                {/* ARRAY SIZE CONTROLLER */}
                <div className="control-group">
                  <label>Array Size: {arraySize}</label>

                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={arraySize}
                    disabled={isSorting || isBattleRunning}
                    onChange={handleArraySizeChange}
                  />
                </div>

                <div className="control-group">
                  <label>Select Algorithm</label>

                  <select
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                    disabled={isSorting}
                  >
                    <option>Bubble Sort</option>
                    <option>Selection Sort</option>
                    <option>Insertion Sort</option>
                    <option>Merge Sort</option>
                    <option>Quick Sort</option>
                    <option>Heap Sort</option>
                  </select>
                </div>

                <div className="control-group">
                  <label>Animation Speed: {speed}%</label>

                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={speed}
                    onChange={(e) =>
                      setSpeed(Number(e.target.value))
                    }
                  />
                </div>

                <button
                  className="primary-btn"
                  onClick={startSorting}
                  disabled={isSorting || sorted || isBattleRunning}
                >
                  <Play size={16} />
                  Start Sorting
                </button>

                {isSorting && (
                  <button
                    className="secondary-btn"
                    onClick={togglePause}
                  >
                    <Pause size={16} />
                    {isPaused ? "Resume" : "Pause"}
                  </button>
                )}

                <button
                  className="icon-btn"
                  onClick={resetSorting}
                  disabled={!isSorting && !sorted}
                >
                  <RotateCcw size={17} />
                </button>
              </div>

              {/* ARRAY BARS */}
              <div className="chart-area">
                <div className="chart-label">
                  <span>ARRAY ELEMENTS</span>
                  <span>{array.length} ITEMS</span>
                </div>

                <div className="bars">
                  {array.map((value, index) => (
                    <div className="bar-column" key={index}>
                      <div
                        className="bar"
                        style={{
                          height: `${value}%`,
                          background: sorted
                            ? "#22c55e"
                            : currentPair.includes(index)
                              ? "#f59e0b"
                              : "linear-gradient(180deg, #818cf8, #4f46e5)",
                        }}
                        title={value}
                      />

                      <small>{value}</small>
                    </div>
                  ))}
                </div>
              </div>

              {/* LEGEND */}
              <div className="legend">
                <span>
                  <i className="legend-dot blue"></i>
                  Unsorted
                </span>

                <span>
                  <i className="legend-dot green"></i>
                  Sorted
                </span>

                <span>
                  <i className="legend-dot orange"></i>
                  Comparing
                </span>
              </div>
            </section>

            {/* COMPLEXITY ANALYZER */}
            <section className="complexity-card">
              <div className="complexity-heading">
                <div>
                  <h2>Time & Space Complexity</h2>

                  <p>
                    Complexity analysis for {algorithm}
                  </p>
                </div>

                <Clock size={26} />
              </div>

              <div className="complexity-grid">
                <div className="complexity-item">
                  <span>Best Case</span>
                  <h2>{complexity.best}</h2>
                </div>

                <div className="complexity-item">
                  <span>Average Case</span>
                  <h2>{complexity.average}</h2>
                </div>

                <div className="complexity-item">
                  <span>Worst Case</span>
                  <h2>{complexity.worst}</h2>
                </div>

                <div className="complexity-item">
                  <span>Space Complexity</span>
                  <h2>{complexity.space}</h2>
                </div>
              </div>

              <p className="complexity-note">
                These values represent theoretical complexity,
                not measured execution time.
              </p>
            </section>

            {/* BOTTOM CARDS */}
            <section className="bottom-grid">
              <div className="info-card">
                <Code2 />
                <h3>Algorithm Code</h3>
                <p>
                  Understand how the selected algorithm works.
                </p>
              </div>

              <div className="info-card">
                <Clock />
                <h3>Performance Analysis</h3>
                <p>
                  Compare time and space complexity.
                </p>
              </div>

              <div className="info-card">
                <BarChart3 />
                <h3>Statistics</h3>
                <p>
                  Comparisons: {comparisons} | Swaps / Writes: {swaps}
                </p>
              </div>
            </section>

            <footer>
              © 2026 SortMaster. Interactive Sorting Algorithm Visualizer.
            </footer>
          </>
        )}

        {/* ANALYSIS PAGE */}
        {activePage === "analysis" && (
          <section className="analysis-page">
            <header className="topbar">
              <div>
                <p className="welcome">ALGORITHM PERFORMANCE</p>
                <h1>Complexity Analysis</h1>
              </div>

              <BarChart3 size={32} />
            </header>

            <p className="learning-description">
              Compare the theoretical time and space complexity
              of all six sorting algorithms.
            </p>

            <section className="complexity-card">
              <div className="complexity-heading">
                <h2>Algorithm Complexity Table</h2>
                <Clock size={26} />
              </div>

              <div className="history-table-wrapper">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Best Case</th>
                      <th>Average Case</th>
                      <th>Worst Case</th>
                      <th>Space</th>
                    </tr>
                  </thead>

                  <tbody>
                    {Object.entries(complexityData).map(
                      ([name, data]) => (
                        <tr key={name}>
                          <td>{name}</td>
                          <td>{data.best}</td>
                          <td>{data.average}</td>
                          <td>{data.worst}</td>
                          <td>{data.space}</td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        )}

        {/* BATTLE MODE */}
        {activePage === "battle" && (
          <section className="battle-page">
            <header className="topbar">
              <div>
                <p className="welcome">
                  SORTING ALGORITHM CHALLENGE
                </p>

                <h1>Algorithm Battle Mode</h1>
              </div>

              <Trophy size={32} />
            </header>

            <p className="battle-description">
              Compare two sorting algorithms using the same array
              and discover which one performs better.
            </p>

            <section className="complexity-card battle-card">
              <div className="complexity-heading">
                <Trophy size={22} />
                <h2>Choose Your Algorithms</h2>
              </div>

              <p>
                Both algorithms will sort the same original array.
              </p>

              <div className="battle-controls">
                <div>
                  <label>Algorithm 1</label>

                  <select
                    value={battleAlgorithm1}
                    onChange={(e) => {
                      setBattleAlgorithm1(e.target.value);
                      setBattleResult(null);
                    }}
                  >
                    <option value="bubble">Bubble Sort</option>
                    <option value="selection">Selection Sort</option>
                    <option value="insertion">Insertion Sort</option>
                    <option value="merge">Merge Sort</option>
                    <option value="quick">Quick Sort</option>
                    <option value="heap">Heap Sort</option>
                  </select>
                </div>

                <div>
                  <label>Algorithm 2</label>

                  <select
                    value={battleAlgorithm2}
                    onChange={(e) => {
                      setBattleAlgorithm2(e.target.value);
                      setBattleResult(null);
                    }}
                  >
                    <option value="bubble">Bubble Sort</option>
                    <option value="selection">Selection Sort</option>
                    <option value="insertion">Insertion Sort</option>
                    <option value="merge">Merge Sort</option>
                    <option value="quick">Quick Sort</option>
                    <option value="heap">Heap Sort</option>
                  </select>
                </div>
              </div>

              <button
                className="secondary-btn"
                onClick={generateArray}
                disabled={isSorting || isBattleRunning}
              >
                <Shuffle size={16} />
                Generate New Array
              </button>

              <p className="battle-array-info">
                Both algorithms will use the current dashboard array
                of {array.length} elements.
              </p>

              <button
                className="start-btn"
                onClick={runBattle}
                disabled={
                  isBattleRunning ||
                  isSorting ||
                  battleAlgorithm1 === battleAlgorithm2
                }
              >
                {isBattleRunning ? "Running..." : "Start Battle"}
              </button>

              {battleAlgorithm1 === battleAlgorithm2 && (
                <p>
                  Please select two different algorithms.
                </p>
              )}

              {battleResult && (
                <div className="battle-results">
                  <h3>Battle Results</h3>

                  <div className="battle-result-grid">
                    <div>
                      <h4>
                        {algorithmNames[battleAlgorithm1].toUpperCase()}
                      </h4>

                      <p>
                        Time: {battleResult.algorithm1.time} ms
                      </p>

                      <p>
                        Steps: {battleResult.algorithm1.steps}
                      </p>
                    </div>

                    <div>
                      <h4>
                        {algorithmNames[battleAlgorithm2].toUpperCase()}
                      </h4>

                      <p>
                        Time: {battleResult.algorithm2.time} ms
                      </p>

                      <p>
                        Steps: {battleResult.algorithm2.steps}
                      </p>
                    </div>
                  </div>

                  <h3>
                    Winner:{" "}
                    {battleResult.winner === "Tie"
                      ? "It's a Tie!"
                      : algorithmNames[battleResult.winner].toUpperCase() +
                        " 🏆"}
                  </h3>

                  <div className="battle-chart">
                    <h3>Execution Time Comparison</h3>

                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart
                        data={[
                          {
                            name: algorithmNames[battleAlgorithm1],
                            time: Number(battleResult.algorithm1.time),
                          },
                          {
                            name: algorithmNames[battleAlgorithm2],
                            time: Number(battleResult.algorithm2.time),
                          },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />

                        <Bar
                          dataKey="time"
                          name="Time (ms)"
                          fill="#6366f1"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </section>
          </section>
        )}

        {/* LEARNING CENTER */}
        {activePage === "learning" && <LearningCenter />}

        {/* SORTING HISTORY */}
        {activePage === "history" && (
          <section className="history-page">
            <header className="topbar">
              <div>
                <p className="welcome">YOUR SORTING ACTIVITY</p>
                <h1>Sorting History</h1>
              </div>

              <History size={32} />
            </header>

            <p className="learning-description">
              View your previously completed sorting sessions.
            </p>

            <section className="stats-grid">
              <div className="stat-card">
                <span>Total Sessions</span>
                <h2>{sortingHistory.length}</h2>
                <small>Sorting activities</small>
              </div>

              <div className="stat-card">
                <span>Algorithms Used</span>

                <h2>
                  {
                    new Set(
                      sortingHistory.map((item) => item.algorithm)
                    ).size
                  }
                </h2>

                <small>Different algorithms</small>
              </div>
            </section>

            <section className="complexity-card history-card">
              <div className="complexity-heading">
                <h2>Recent Sorting Sessions</h2>

                <button
                  className="secondary-btn"
                  onClick={() => setSortingHistory([])}
                  disabled={sortingHistory.length === 0}
                >
                  Clear History
                </button>
              </div>

              {sortingHistory.length === 0 ? (
                <p className="history-empty">
                  No sorting history yet. Complete a sorting
                  animation to see your results here.
                </p>
              ) : (
                <div className="history-table-wrapper">
                  <table className="history-table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Array Size</th>
                        <th>Comparisons</th>
                        <th>Swaps / Writes</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {sortingHistory.map((item) => (
                        <tr key={item.id}>
                          <td>{item.algorithm}</td>
                          <td>{item.arraySize}</td>
                          <td>{item.comparisons}</td>
                          <td>{item.swaps}</td>
                          <td>{item.status}</td>
                          <td>{item.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
