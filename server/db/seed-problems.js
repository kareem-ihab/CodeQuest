// Run with: node db/seed-problems.js
const path = require('path')
const Database = require('better-sqlite3')

const db = new Database(path.join(__dirname, 'codequest.db'))

const insertProblem = db.prepare(
  'INSERT INTO problems (topic_id, question, correct_answer, difficulty) VALUES (?, ?, ?, ?)'
)

function getTopicId(name) {
  return db.prepare('SELECT id FROM topics WHERE name = ?').get(name).id
}

const sortingId = getTopicId('Sorting')
const searchingId = getTopicId('Searching')
const treesId = getTopicId('Trees')
const graphsId = getTopicId('Graphs')

const newProblems = [
  // Sorting
  [sortingId, 'What is the average time complexity of Bubble Sort?', 'O(n^2)', 'easy'],
  [sortingId, 'What is the time complexity of Merge Sort?', 'O(n log n)', 'medium'],
  [sortingId, 'Is Bubble Sort a stable sorting algorithm? (yes/no)', 'yes', 'easy'],

  // Searching
  [searchingId, 'What is the time complexity of Binary Search on a sorted array?', 'O(log n)', 'easy'],
  [searchingId, 'Does Binary Search require the array to be sorted first? (yes/no)', 'yes', 'easy'],
  [searchingId, 'What is the time complexity of Linear Search in the worst case?', 'O(n)', 'medium'],

  // Trees
  [treesId, 'In a Binary Search Tree, are left child values smaller or larger than the parent?', 'smaller', 'easy'],
  [treesId, 'What is the time complexity of searching in a balanced BST?', 'O(log n)', 'medium'],
  [treesId, 'What traversal visits Left, Root, Right in that order?', 'inorder', 'medium'],

  // Graphs
  [graphsId, 'What does BFS stand for?', 'Breadth First Search', 'easy'],
  [graphsId, 'What data structure does BFS use internally? (queue/stack)', 'queue', 'medium'],
  [graphsId, 'What data structure does DFS typically use internally? (queue/stack)', 'stack', 'medium'],
]

for (const p of newProblems) {
  insertProblem.run(...p)
}

console.log(`Added ${newProblems.length} new problems across Sorting, Searching, Trees, and Graphs.`)