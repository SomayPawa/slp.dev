// Learning roadmaps. `sheet` = matching topic name in sdesheet.js (problem count is derived from it).
const roadmaps = [
  {
    id: "dsa",
    name: "DSA Roadmap",
    description:
      "Learn each topic, then solve problems on it before moving on. Order matters: later topics build on earlier ones.",
    difficulty: "Beginner → Advanced",
    duration: "4–6 months",
    topics: [
      {
        id: "dsa-complexity",
        study: "Spend 3–4 days. After every solution, write its time and space complexity before checking anything.",
        title: "1. Complexity & Language Basics",
        description: "Pick one language and learn to judge how fast code is.",
        content: [
          "Big-O for time and space; reading constraints (n ≤ 1e5 → O(n log n))",
          "Your language's standard library: arrays, maps, sets, sorting, strings",
          "Recursion basics and dry-running code by hand",
        ],
      },
      {
        id: "dsa-arrays",
        study: "Solve the easy problems first, then the mediums. For each one, write the brute force, then improve it.",
        title: "2. Arrays & Strings",
        description: "The base of almost every interview question.",
        sheet: "Arrays",
        content: [
          "Traversal, in-place swaps, prefix sums",
          "Kadane's algorithm, Dutch national flag, matrix traversal",
          "String manipulation and frequency counting",
        ],
      },
      {
        id: "dsa-two-pointer",
        study: "Learn the two templates (fixed and variable window), then solve 8–10 problems using only those templates.",
        title: "3. Two Pointers & Sliding Window",
        description: "Turn O(n²) scans into O(n).",
        sheet: "Sliding Window and Two Pointer",
        content: [
          "Opposite-end and same-direction pointers",
          "Fixed vs variable size windows",
          "When the window can shrink (the 'at most K' trick)",
        ],
      },
      {
        id: "dsa-hashing",
        study: "Ask 'can a map remove this inner loop?' on every problem. For binary search, practise defining the search range.",
        title: "4. Hashing, Sorting & Binary Search",
        description: "Trade memory for speed, then search smartly.",
        content: [
          "HashMap / HashSet patterns: two-sum, grouping, counting",
          "Merge sort, quick sort, custom comparators",
          "Binary search on index and on answer",
        ],
      },
      {
        id: "dsa-linked-list",
        study: "Draw the pointers on paper before coding. Redo each linked-list problem a week later without help.",
        title: "5. Linked List, Stack & Queue",
        description: "Pointer manipulation and ordering structures.",
        content: [
          "Reverse, cycle detection (fast/slow), merge lists",
          "Monotonic stack, next greater element",
          "Queue, deque, and implementing one with the other",
        ],
      },
      {
        id: "dsa-recursion",
        study: "Always draw the recursion tree first. Write the choose / explore / un-choose steps as comments, then fill in the code.",
        title: "6. Recursion & Backtracking",
        description: "Explore all choices, prune the bad ones.",
        content: [
          "Subsets, permutations, combination sum",
          "N-Queens, Sudoku: choose → explore → un-choose",
          "Drawing the recursion tree to find complexity",
        ],
      },
      {
        id: "dsa-trees",
        study: "Write DFS and BFS from memory until it is automatic. Most tree problems are a small change to one of them.",
        title: "7. Trees & Binary Search Trees",
        description: "Recursion meets data structures.",
        content: [
          "DFS (pre/in/post-order) and BFS level order",
          "Height, diameter, LCA, path sums",
          "BST properties, insert/delete/validate",
        ],
      },
      {
        id: "dsa-heap",
        study: "Learn when a heap beats sorting (Top-K, streaming data), then solve 5–6 Top-K problems.",
        title: "8. Heaps & Priority Queue",
        description: "Always know the min or max in O(log n).",
        content: [
          "Top-K problems, merge K sorted lists",
          "Two heaps for running median",
          "Heapify and heap sort",
        ],
      },
      {
        id: "dsa-graphs",
        study: "Start with BFS/DFS on grids, then adjacency lists, then shortest paths. Do not rush into Dijkstra.",
        title: "9. Graphs",
        description: "Model almost anything as nodes and edges.",
        content: [
          "Adjacency list, BFS, DFS, connected components",
          "Topological sort, cycle detection",
          "Dijkstra, Union-Find, minimum spanning tree",
        ],
      },
      {
        id: "dsa-dp",
        study: "Always write the plain recursion first, add memoization, then convert to a table. Do not skip steps.",
        title: "10. Dynamic Programming",
        description: "Hardest topic; leave it until recursion feels easy.",
        content: [
          "Recursion → memoization → tabulation → space optimisation",
          "1D/2D DP, knapsack, LCS/LIS, grid paths",
          "DP on strings, subsequences and intervals",
        ],
      },
      {
        id: "dsa-advanced",
        study: "One topic per few days. For greedy, always try to find a counter-example before trusting your idea.",
        title: "11. Tries, Greedy & Bit Manipulation",
        description: "Specialised tools that finish the toolbox.",
        content: [
          "Trie for prefix search",
          "Greedy: intervals, activity selection, when it fails",
          "Bit tricks: XOR, masks, counting set bits",
        ],
      },
      {
        id: "dsa-practice",
        study: "Do one timed set per week: 2 problems in 45 minutes. Keep a list of mistakes and re-solve them.",
        title: "12. Mock Interviews & Revision",
        description: "Practise under time pressure.",
        content: [
          "Timed contests (LeetCode weekly, Codeforces)",
          "Re-solve problems you got wrong without looking at notes",
          "Explain your approach out loud before coding",
        ],
      },
    ],
  },
];

export default roadmaps;
