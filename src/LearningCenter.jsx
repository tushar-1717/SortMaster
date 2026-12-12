
import { useState } from "react";
import { BookOpen, Clock, Code2 } from "lucide-react";

const lessons = {
  "Bubble Sort": {
    description:
      "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
    working: [
      "Start from the first element of the array.",
      "Compare two adjacent elements.",
      "Swap them if the left element is greater.",
      "Continue until the end of the array.",
      "Repeat until the array is sorted.",
    ],
    example: "5, 3, 8, 2 → 3, 5, 2, 8 → 3, 2, 5, 8 → 2, 3, 5, 8",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Selection Sort": {
    description:
      "Selection Sort finds the smallest element and places it at the beginning of the unsorted portion.",
    working: [
      "Start from the first position.",
      "Find the smallest element in the remaining array.",
      "Swap it with the current position.",
      "Move to the next position.",
      "Repeat until the array is sorted.",
    ],
    example: "5, 3, 8, 2 → 2, 3, 8, 5 → 2, 3, 5, 8",
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Insertion Sort": {
    description:
      "Insertion Sort builds a sorted portion by inserting each new element into its correct position.",
    working: [
      "Consider the first element as sorted.",
      "Pick the next element.",
      "Compare it with elements in the sorted portion.",
      "Shift larger elements to the right.",
      "Insert the selected element in its correct position.",
    ],
    example: "5, 3, 8, 2 → 3, 5, 8, 2 → 3, 5, 8, 2 → 2, 3, 5, 8",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  "Merge Sort": {
    description:
      "Merge Sort uses divide and conquer. It divides the array into smaller parts, sorts them, and merges them.",
    working: [
      "Divide the array into two halves.",
      "Continue dividing until each part has one element.",
      "Compare elements from smaller parts.",
      "Merge them in sorted order.",
      "Continue until the complete array is merged.",
    ],
    example: "5, 3, 8, 2 → [5, 3] [8, 2] → [3, 5] [2, 8] → 2, 3, 5, 8",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
  },
  "Quick Sort": {
    description:
      "Quick Sort selects a pivot element and partitions the array around it.",
    working: [
      "Choose a pivot element.",
      "Partition elements into smaller and larger groups.",
      "Place the pivot in its correct position.",
      "Apply the same process to the left and right partitions.",
      "Continue until the array is sorted.",
    ],
    example: "5, 3, 8, 2 → pivot 5 → [3, 2] 5 [8] → 2, 3, 5, 8",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n) avg.",
  },
  "Heap Sort": {
    description:
      "Heap Sort uses a binary heap data structure to repeatedly extract the largest element.",
    working: [
      "Build a max heap from the array.",
      "The largest element is at the root.",
      "Swap the root with the last element.",
      "Reduce the heap size and restore the heap property.",
      "Repeat until the array is sorted.",
    ],
    example: "Build max heap → move largest to end → rebuild heap → repeat",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
  },
};

function LearningCenter() {
  const [selected, setSelected] = useState("Bubble Sort");
  const lesson = lessons[selected];

  return (
    <section className="learning-page">
      <header className="topbar">
        <div>
          <p className="welcome">LEARN SORTING ALGORITHMS</p>
          <h1>Learning Center</h1>
        </div>
        <BookOpen size={32} />
      </header>

      <p className="learning-description">
        Explore how different sorting algorithms work, understand
        their steps, and learn about their time and space complexity.
      </p>

      <section className="complexity-card">
        <div className="complexity-heading">
          <BookOpen size={24} />
          <h2>Select an Algorithm</h2>
        </div>

        <div className="learning-algorithm-list">
          {Object.keys(lessons).map((name) => (
            <button
              key={name}
              className={
                selected === name
                  ? "learning-algorithm active"
                  : "learning-algorithm"
              }
              onClick={() => setSelected(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </section>

      <section className="complexity-card learning-lesson">
        <div className="complexity-heading">
          <Code2 size={24} />
          <h2>{selected}</h2>
        </div>

        <p>{lesson.description}</p>

        <h3>How does it work?</h3>

        <ol className="learning-steps">
          {lesson.working.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>

        <h3>Example</h3>
        <div className="learning-example">
          {lesson.example}
        </div>
      </section>

      <section className="complexity-card">
        <div className="complexity-heading">
          <Clock size={24} />
          <h2>Complexity Analysis</h2>
        </div>

        <div className="complexity-grid">
          <div className="complexity-item">
            <span>Best Case</span>
            <h2>{lesson.best}</h2>
          </div>

          <div className="complexity-item">
            <span>Average Case</span>
            <h2>{lesson.average}</h2>
          </div>

          <div className="complexity-item">
            <span>Worst Case</span>
            <h2>{lesson.worst}</h2>
          </div>

          <div className="complexity-item">
            <span>Space Complexity</span>
            <h2>{lesson.space}</h2>
          </div>
        </div>
      </section>

      <footer>
        © 2026 SortMaster. Learning Center.
      </footer>
    </section>
  );
}

export default LearningCenter;
