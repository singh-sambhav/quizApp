import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { QuestionModel } from '../dao/schemas/question.schema';

interface SeedQuestion {
  difficulty: number;
  prompt: string;
  choices: string[];
  correctAnswer: string[];
  tags: string[];
}

const seedQuestions: SeedQuestion[] = [
  // ============ DIFFICULTY 1 (Easy General Knowledge) ============
  { difficulty: 1, prompt: "What color is the sky on a clear day?", choices: ["Red", "Blue", "Green", "Yellow"], correctAnswer: ["Blue"], tags: ["general", "easy"] },
  { difficulty: 1, prompt: "How many days are in a week?", choices: ["5", "6", "7", "8"], correctAnswer: ["7"], tags: ["general", "easy"] },
  { difficulty: 1, prompt: "What is 2 + 2?", choices: ["3", "4", "5", "6"], correctAnswer: ["4"], tags: ["math", "easy"] },
  { difficulty: 1, prompt: "Which animal says 'meow'?", choices: ["Dog", "Cat", "Bird", "Fish"], correctAnswer: ["Cat"], tags: ["general", "easy"] },
  { difficulty: 1, prompt: "What is the first letter of the alphabet?", choices: ["B", "A", "C", "D"], correctAnswer: ["A"], tags: ["general", "easy"] },
  { difficulty: 1, prompt: "How many legs does a spider have?", choices: ["6", "8", "10", "4"], correctAnswer: ["8"], tags: ["science", "easy"] },
  { difficulty: 1, prompt: "What do bees make?", choices: ["Milk", "Honey", "Butter", "Jam"], correctAnswer: ["Honey"], tags: ["science", "easy"] },
  { difficulty: 1, prompt: "What shape has three sides?", choices: ["Square", "Circle", "Triangle", "Rectangle"], correctAnswer: ["Triangle"], tags: ["math", "easy"] },
  { difficulty: 1, prompt: "What is the opposite of 'hot'?", choices: ["Warm", "Cold", "Mild", "Dry"], correctAnswer: ["Cold"], tags: ["general", "easy"] },
  { difficulty: 1, prompt: "Which planet do we live on?", choices: ["Mars", "Venus", "Earth", "Jupiter"], correctAnswer: ["Earth"], tags: ["science", "easy"] },

  // ============ DIFFICULTY 2 ============
  { difficulty: 2, prompt: "What is the capital of France?", choices: ["Berlin", "Madrid", "Paris", "Rome"], correctAnswer: ["Paris"], tags: ["geography"] },
  { difficulty: 2, prompt: "What is 15 + 27?", choices: ["42", "43", "41", "40"], correctAnswer: ["42"], tags: ["math"] },
  { difficulty: 2, prompt: "How many continents are there?", choices: ["5", "6", "7", "8"], correctAnswer: ["7"], tags: ["geography"] },
  { difficulty: 2, prompt: "What gas do plants absorb from the atmosphere?", choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correctAnswer: ["Carbon Dioxide"], tags: ["science"] },
  { difficulty: 2, prompt: "What is the boiling point of water in Celsius?", choices: ["90", "95", "100", "110"], correctAnswer: ["100"], tags: ["science"] },
  { difficulty: 2, prompt: "Who wrote 'Romeo and Juliet'?", choices: ["Dickens", "Shakespeare", "Hemingway", "Twain"], correctAnswer: ["Shakespeare"], tags: ["literature"] },
  { difficulty: 2, prompt: "What is the largest ocean on Earth?", choices: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: ["Pacific"], tags: ["geography"] },
  { difficulty: 2, prompt: "How many sides does a hexagon have?", choices: ["5", "6", "7", "8"], correctAnswer: ["6"], tags: ["math"] },
  { difficulty: 2, prompt: "What element has the chemical symbol 'O'?", choices: ["Gold", "Oxygen", "Osmium", "Oganesson"], correctAnswer: ["Oxygen"], tags: ["science"] },
  { difficulty: 2, prompt: "In which year did World War II end?", choices: ["1943", "1944", "1945", "1946"], correctAnswer: ["1945"], tags: ["history"] },

  // ============ DIFFICULTY 3 ============
  { difficulty: 3, prompt: "What is the square root of 144?", choices: ["10", "11", "12", "13"], correctAnswer: ["12"], tags: ["math"] },
  { difficulty: 3, prompt: "What is the chemical formula for water?", choices: ["CO2", "H2O", "NaCl", "O2"], correctAnswer: ["H2O"], tags: ["science"] },
  { difficulty: 3, prompt: "Which planet is known as the Red Planet?", choices: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: ["Mars"], tags: ["science"] },
  { difficulty: 3, prompt: "What is the smallest prime number?", choices: ["0", "1", "2", "3"], correctAnswer: ["2"], tags: ["math"] },
  { difficulty: 3, prompt: "What language has the most native speakers?", choices: ["English", "Spanish", "Hindi", "Mandarin Chinese"], correctAnswer: ["Mandarin Chinese"], tags: ["general"] },
  { difficulty: 3, prompt: "What is the largest organ in the human body?", choices: ["Heart", "Liver", "Skin", "Brain"], correctAnswer: ["Skin"], tags: ["science"] },
  { difficulty: 3, prompt: "What does CPU stand for?", choices: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], correctAnswer: ["Central Processing Unit"], tags: ["tech"] },
  { difficulty: 3, prompt: "What is the speed of light approximately?", choices: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"], correctAnswer: ["300,000 km/s"], tags: ["science"] },
  { difficulty: 3, prompt: "Which country gifted the Statue of Liberty to the USA?", choices: ["UK", "Germany", "France", "Spain"], correctAnswer: ["France"], tags: ["history"] },
  { difficulty: 3, prompt: "What is 7 × 8?", choices: ["54", "56", "58", "48"], correctAnswer: ["56"], tags: ["math"] },

  // ============ DIFFICULTY 4 ============
  { difficulty: 4, prompt: "What is the powerhouse of the cell?", choices: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"], correctAnswer: ["Mitochondria"], tags: ["biology"] },
  { difficulty: 4, prompt: "In what year was the Declaration of Independence signed?", choices: ["1774", "1775", "1776", "1777"], correctAnswer: ["1776"], tags: ["history"] },
  { difficulty: 4, prompt: "What is the binary representation of the decimal number 10?", choices: ["1010", "1100", "1001", "1110"], correctAnswer: ["1010"], tags: ["tech", "math"] },
  { difficulty: 4, prompt: "What programming paradigm does JavaScript primarily use?", choices: ["Functional", "Object-Oriented", "Multi-paradigm", "Procedural"], correctAnswer: ["Multi-paradigm"], tags: ["tech"] },
  { difficulty: 4, prompt: "What is the chemical symbol for gold?", choices: ["Go", "Gd", "Au", "Ag"], correctAnswer: ["Au"], tags: ["science"] },
  { difficulty: 4, prompt: "Which data structure uses FIFO (First In, First Out)?", choices: ["Stack", "Queue", "Tree", "Graph"], correctAnswer: ["Queue"], tags: ["tech"] },
  { difficulty: 4, prompt: "What is the derivative of x²?", choices: ["x", "2x", "x²", "2"], correctAnswer: ["2x"], tags: ["math"] },
  { difficulty: 4, prompt: "What is the capital of Australia?", choices: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correctAnswer: ["Canberra"], tags: ["geography"] },
  { difficulty: 4, prompt: "Which protocol is used for secure web browsing?", choices: ["HTTP", "FTP", "HTTPS", "SMTP"], correctAnswer: ["HTTPS"], tags: ["tech"] },
  { difficulty: 4, prompt: "What is the pH of pure water?", choices: ["5", "6", "7", "8"], correctAnswer: ["7"], tags: ["science"] },

  // ============ DIFFICULTY 5 ============
  { difficulty: 5, prompt: "What is the time complexity of binary search?", choices: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correctAnswer: ["O(log n)"], tags: ["tech", "algorithms"] },
  { difficulty: 5, prompt: "What is the Pythagorean theorem?", choices: ["a+b=c", "a²+b²=c²", "a×b=c", "a/b=c"], correctAnswer: ["a²+b²=c²"], tags: ["math"] },
  { difficulty: 5, prompt: "What is the most abundant gas in Earth's atmosphere?", choices: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correctAnswer: ["Nitrogen"], tags: ["science"] },
  { difficulty: 5, prompt: "In which layer of the OSI model does TCP operate?", choices: ["Network", "Transport", "Session", "Application"], correctAnswer: ["Transport"], tags: ["tech", "networking"] },
  { difficulty: 5, prompt: "What year was the first iPhone released?", choices: ["2005", "2006", "2007", "2008"], correctAnswer: ["2007"], tags: ["tech", "history"] },
  { difficulty: 5, prompt: "What is the integral of 1/x?", choices: ["x", "ln(x)", "1/x²", "e^x"], correctAnswer: ["ln(x)"], tags: ["math"] },
  { difficulty: 5, prompt: "Which sorting algorithm has the best average-case time complexity?", choices: ["Bubble Sort", "Merge Sort", "Selection Sort", "Insertion Sort"], correctAnswer: ["Merge Sort"], tags: ["tech", "algorithms"] },
  { difficulty: 5, prompt: "What is Avogadro's number approximately?", choices: ["6.022 × 10²³", "3.14 × 10²³", "6.022 × 10²⁰", "9.8 × 10²³"], correctAnswer: ["6.022 × 10²³"], tags: ["science"] },
  { difficulty: 5, prompt: "What does SQL stand for?", choices: ["Structured Query Language", "Simple Query Language", "Sequential Query Logic", "Standard Query Language"], correctAnswer: ["Structured Query Language"], tags: ["tech"] },
  { difficulty: 5, prompt: "Who developed the theory of general relativity?", choices: ["Newton", "Einstein", "Hawking", "Bohr"], correctAnswer: ["Einstein"], tags: ["science", "history"] },

  // ============ DIFFICULTY 6 ============
  { difficulty: 6, prompt: "What is the CAP theorem about?", choices: ["Cryptography", "Distributed systems tradeoffs", "CPU architecture", "Cache policy"], correctAnswer: ["Distributed systems tradeoffs"], tags: ["tech", "systems"] },
  { difficulty: 6, prompt: "What is the space complexity of merge sort?", choices: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correctAnswer: ["O(n)"], tags: ["tech", "algorithms"] },
  { difficulty: 6, prompt: "What is a closure in programming?", choices: ["A loop construct", "A function with access to its outer scope", "A class method", "A type of error"], correctAnswer: ["A function with access to its outer scope"], tags: ["tech"] },
  { difficulty: 6, prompt: "What is the half-life of Carbon-14?", choices: ["2,730 years", "5,730 years", "11,460 years", "1,000 years"], correctAnswer: ["5,730 years"], tags: ["science"] },
  { difficulty: 6, prompt: "In Redis, what data structure is a Sorted Set backed by?", choices: ["Hash Table", "Skip List + Hash Table", "B-Tree", "Linked List"], correctAnswer: ["Skip List + Hash Table"], tags: ["tech", "databases"] },
  { difficulty: 6, prompt: "What is eventual consistency?", choices: ["All nodes always agree", "Data converges over time", "Only one node is authoritative", "Transactions are ACID"], correctAnswer: ["Data converges over time"], tags: ["tech", "systems"] },
  { difficulty: 6, prompt: "What is the Heisenberg Uncertainty Principle?", choices: ["Energy is quantized", "Cannot simultaneously know exact position and momentum", "Matter and energy are equivalent", "Light is both wave and particle"], correctAnswer: ["Cannot simultaneously know exact position and momentum"], tags: ["science"] },
  { difficulty: 6, prompt: "What HTTP status code means 'Conflict'?", choices: ["400", "403", "409", "422"], correctAnswer: ["409"], tags: ["tech"] },
  { difficulty: 6, prompt: "What is the amortized time complexity of inserting into a dynamic array?", choices: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correctAnswer: ["O(1)"], tags: ["tech", "algorithms"] },
  { difficulty: 6, prompt: "Who invented the World Wide Web?", choices: ["Vint Cerf", "Tim Berners-Lee", "Alan Turing", "Steve Jobs"], correctAnswer: ["Tim Berners-Lee"], tags: ["tech", "history"] },

  // ============ DIFFICULTY 7 ============
  { difficulty: 7, prompt: "What is the difference between concurrency and parallelism?", choices: ["They are the same", "Concurrency is about structure, parallelism is about execution", "Parallelism is single-threaded", "Concurrency requires multiple CPUs"], correctAnswer: ["Concurrency is about structure, parallelism is about execution"], tags: ["tech", "systems"] },
  { difficulty: 7, prompt: "What is the time complexity of finding the shortest path using Dijkstra's algorithm with a binary heap?", choices: ["O(V²)", "O(V + E)", "O((V + E) log V)", "O(V × E)"], correctAnswer: ["O((V + E) log V)"], tags: ["tech", "algorithms"] },
  { difficulty: 7, prompt: "What is a B-tree primarily used for?", choices: ["In-memory sorting", "Database indexing on disk", "Graph traversal", "Hash collision resolution"], correctAnswer: ["Database indexing on disk"], tags: ["tech", "databases"] },
  { difficulty: 7, prompt: "What is the Byzantine Generals Problem about?", choices: ["Network routing", "Achieving consensus with faulty nodes", "Database replication", "Load balancing"], correctAnswer: ["Achieving consensus with faulty nodes"], tags: ["tech", "systems"] },
  { difficulty: 7, prompt: "What is the difference between TCP and UDP?", choices: ["TCP is faster", "UDP guarantees delivery", "TCP is connection-oriented, UDP is connectionless", "They use different ports"], correctAnswer: ["TCP is connection-oriented, UDP is connectionless"], tags: ["tech", "networking"] },
  { difficulty: 7, prompt: "What is a bloom filter?", choices: ["A sorting algorithm", "A probabilistic data structure for set membership", "A type of hash table", "A graph algorithm"], correctAnswer: ["A probabilistic data structure for set membership"], tags: ["tech", "algorithms"] },
  { difficulty: 7, prompt: "What is MVCC in databases?", choices: ["Multi-Value Cache Control", "Multi-Version Concurrency Control", "Main Version Copy Control", "Multiple Virtual Connection Channel"], correctAnswer: ["Multi-Version Concurrency Control"], tags: ["tech", "databases"] },
  { difficulty: 7, prompt: "What is the Liskov Substitution Principle?", choices: ["Classes should be open for extension", "Depend on abstractions", "Subtypes must be substitutable for base types", "Single responsibility"], correctAnswer: ["Subtypes must be substitutable for base types"], tags: ["tech"] },
  { difficulty: 7, prompt: "What is consistent hashing used for?", choices: ["Encryption", "Distributing data across nodes with minimal reshuffling", "Password storage", "Sorting"], correctAnswer: ["Distributing data across nodes with minimal reshuffling"], tags: ["tech", "systems"] },
  { difficulty: 7, prompt: "What is the Raft consensus algorithm?", choices: ["A sorting technique", "A leader-based consensus protocol", "A caching strategy", "A load balancing method"], correctAnswer: ["A leader-based consensus protocol"], tags: ["tech", "systems"] },

  // ============ DIFFICULTY 8 ============
  { difficulty: 8, prompt: "What is the time complexity of the best known matrix multiplication algorithm?", choices: ["O(n³)", "O(n².3727)", "O(n²)", "O(n² log n)"], correctAnswer: ["O(n².3727)"], tags: ["math", "algorithms"] },
  { difficulty: 8, prompt: "What is a Merkle tree used for?", choices: ["Sorting data", "Efficient verification of data integrity", "Graph shortest path", "Memory management"], correctAnswer: ["Efficient verification of data integrity"], tags: ["tech", "crypto"] },
  { difficulty: 8, prompt: "What is the difference between optimistic and pessimistic locking?", choices: ["They are identical", "Optimistic locks at read, pessimistic at write", "Optimistic checks conflicts at commit, pessimistic prevents concurrent access", "Pessimistic is always faster"], correctAnswer: ["Optimistic checks conflicts at commit, pessimistic prevents concurrent access"], tags: ["tech", "databases"] },
  { difficulty: 8, prompt: "What is CRDTs in distributed systems?", choices: ["Conflict-free Replicated Data Types", "Cache Redundancy Data Transfer", "Concurrent Read Data Threads", "Cross-Region Data Tables"], correctAnswer: ["Conflict-free Replicated Data Types"], tags: ["tech", "systems"] },
  { difficulty: 8, prompt: "What problem does the Two Generals' Problem illustrate?", choices: ["Deadlock", "Impossibility of reliable communication over unreliable channel", "Race conditions", "Memory leaks"], correctAnswer: ["Impossibility of reliable communication over unreliable channel"], tags: ["tech", "systems"] },
  { difficulty: 8, prompt: "What is the purpose of a Write-Ahead Log (WAL)?", choices: ["Speed up reads", "Ensure durability by logging changes before applying them", "Compress data", "Balance load"], correctAnswer: ["Ensure durability by logging changes before applying them"], tags: ["tech", "databases"] },
  { difficulty: 8, prompt: "What is the FLP impossibility result?", choices: ["Sorting cannot be faster than O(n log n)", "Consensus is impossible in async systems with even one crash failure", "P ≠ NP", "Halting problem is undecidable"], correctAnswer: ["Consensus is impossible in async systems with even one crash failure"], tags: ["tech", "systems"] },
  { difficulty: 8, prompt: "In Linux, what does the fork() system call do?", choices: ["Opens a file", "Creates a new process", "Allocates memory", "Sends a signal"], correctAnswer: ["Creates a new process"], tags: ["tech", "os"] },
  { difficulty: 8, prompt: "What is cache coherence?", choices: ["Ensuring caches across cores have consistent data", "Cache eviction policy", "Cache warmup strategy", "Cache partitioning"], correctAnswer: ["Ensuring caches across cores have consistent data"], tags: ["tech", "systems"] },
  { difficulty: 8, prompt: "What is the thundering herd problem?", choices: ["Too many writes to DB", "Many processes waking up for one event causing resource contention", "Network congestion", "Memory fragmentation"], correctAnswer: ["Many processes waking up for one event causing resource contention"], tags: ["tech", "systems"] },

  // ============ DIFFICULTY 9 ============
  { difficulty: 9, prompt: "What is the time complexity of the AKS primality test?", choices: ["O(n)", "O(log n)", "O(log^6 n)", "O(√n)"], correctAnswer: ["O(log^6 n)"], tags: ["math", "algorithms"] },
  { difficulty: 9, prompt: "What is linearizability in distributed systems?", choices: ["Operations appear atomic and in real-time order", "All operations complete in linear time", "Data is stored linearly", "Nodes communicate sequentially"], correctAnswer: ["Operations appear atomic and in real-time order"], tags: ["tech", "systems"] },
  { difficulty: 9, prompt: "What is the Paxos algorithm's primary guarantee?", choices: ["Availability", "Safety (agreement) even with failures", "Performance", "Ordering"], correctAnswer: ["Safety (agreement) even with failures"], tags: ["tech", "systems"] },
  { difficulty: 9, prompt: "What is the difference between serializability and snapshot isolation?", choices: ["They are the same", "Snapshot isolation allows write skew anomalies", "Serializability is weaker", "Snapshot isolation is stronger"], correctAnswer: ["Snapshot isolation allows write skew anomalies"], tags: ["tech", "databases"] },
  { difficulty: 9, prompt: "What is the Chubby lock service designed for?", choices: ["File storage", "Coarse-grained distributed locking", "Message queuing", "Load balancing"], correctAnswer: ["Coarse-grained distributed locking"], tags: ["tech", "systems"] },
  { difficulty: 9, prompt: "What is vector clock used for?", choices: ["Measuring wall-clock time", "Capturing causal ordering of events in distributed systems", "CPU scheduling", "Network latency measurement"], correctAnswer: ["Capturing causal ordering of events in distributed systems"], tags: ["tech", "systems"] },
  { difficulty: 9, prompt: "What is the LSM tree optimized for?", choices: ["Read-heavy workloads", "Write-heavy workloads", "Graph queries", "Full-text search"], correctAnswer: ["Write-heavy workloads"], tags: ["tech", "databases"] },
  { difficulty: 9, prompt: "What is tail latency and why does it matter at scale?", choices: ["Average response time", "The slowest responses that affect user experience at scale", "Network delay", "Queue depth"], correctAnswer: ["The slowest responses that affect user experience at scale"], tags: ["tech", "systems"] },
  { difficulty: 9, prompt: "What does the term 'mechanical sympathy' mean in software engineering?", choices: ["Writing elegant code", "Understanding hardware to write efficient software", "Using design patterns", "Following SOLID principles"], correctAnswer: ["Understanding hardware to write efficient software"], tags: ["tech"] },
  { difficulty: 9, prompt: "What is the sidecar pattern in microservices?", choices: ["A backup service", "A co-located helper process that extends the main service", "A load balancer", "A database proxy"], correctAnswer: ["A co-located helper process that extends the main service"], tags: ["tech", "systems"] },

  // ============ DIFFICULTY 10 (Expert) ============
  { difficulty: 10, prompt: "What is the theoretical lower bound for comparison-based sorting?", choices: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correctAnswer: ["O(n log n)"], tags: ["algorithms", "expert"] },
  { difficulty: 10, prompt: "In the context of databases, what is the phantom read anomaly?", choices: ["Reading uncommitted data", "A transaction sees new rows inserted by another committed transaction", "Reading the same row twice with different values", "Deadlock between readers"], correctAnswer: ["A transaction sees new rows inserted by another committed transaction"], tags: ["tech", "databases", "expert"] },
  { difficulty: 10, prompt: "What is the Gossip protocol's primary advantage in large distributed systems?", choices: ["Strong consistency", "Scalable and eventually consistent information dissemination", "Low latency", "Zero network overhead"], correctAnswer: ["Scalable and eventually consistent information dissemination"], tags: ["tech", "systems", "expert"] },
  { difficulty: 10, prompt: "What is the primary difference between Lamport timestamps and vector clocks?", choices: ["Lamport timestamps are more accurate", "Vector clocks capture causality, Lamport timestamps only capture partial ordering", "They are identical", "Lamport timestamps use more space"], correctAnswer: ["Vector clocks capture causality, Lamport timestamps only capture partial ordering"], tags: ["tech", "systems", "expert"] },
  { difficulty: 10, prompt: "What is the split-brain problem in distributed systems?", choices: ["CPU cache invalidation", "Network partition causing multiple nodes to believe they are the leader", "Database sharding issues", "Memory fragmentation"], correctAnswer: ["Network partition causing multiple nodes to believe they are the leader"], tags: ["tech", "systems", "expert"] },
  { difficulty: 10, prompt: "What is the Turing machine's significance?", choices: ["First electronic computer", "Mathematical model defining computability limits", "First programming language", "First operating system"], correctAnswer: ["Mathematical model defining computability limits"], tags: ["cs", "theory", "expert"] },
  { difficulty: 10, prompt: "What does the P vs NP problem ask?", choices: ["Is parallel computing faster?", "Can every problem verified quickly also be solved quickly?", "Is P always less than NP?", "Are quantum computers faster?"], correctAnswer: ["Can every problem verified quickly also be solved quickly?"], tags: ["cs", "theory", "expert"] },
  { difficulty: 10, prompt: "What is the quorum in distributed consensus?", choices: ["All nodes must agree", "A majority subset sufficient for agreement", "Only the leader decides", "Two nodes are enough"], correctAnswer: ["A majority subset sufficient for agreement"], tags: ["tech", "systems", "expert"] },
  { difficulty: 10, prompt: "What is memory-mapped I/O?", choices: ["Caching files in RAM", "Mapping device registers to memory addresses for CPU access", "Virtual memory paging", "DMA transfers"], correctAnswer: ["Mapping device registers to memory addresses for CPU access"], tags: ["tech", "os", "expert"] },
  { difficulty: 10, prompt: "What is the Actor model in concurrent computation?", choices: ["A design pattern for UIs", "A model where actors are fundamental units that communicate via messages", "A threading library", "A database transaction model"], correctAnswer: ["A model where actors are fundamental units that communicate via messages"], tags: ["tech", "systems", "expert"] },
];

async function seed(): Promise<void> {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/brainbolt';

  console.log('Connecting to MongoDB...');
  await mongoose.connect(mongoUri);
  console.log('Connected.');

  // Clear existing questions
  const existingCount = await QuestionModel.countDocuments();
  if (existingCount > 0) {
    console.log(`Clearing ${existingCount} existing questions...`);
    await QuestionModel.deleteMany({});
  }

  // Transform seed data: hash the correct answers
  const questionsToInsert = seedQuestions.map(q => ({
    difficulty: q.difficulty,
    prompt: q.prompt,
    choices: q.choices,
    correctAnswer: q.correctAnswer,
    tags: q.tags,
  }));

  // Insert
  const result = await QuestionModel.insertMany(questionsToInsert);
  console.log(`\nSeeded ${result.length} questions:`);

  // Summary by difficulty
  for (let d = 1; d <= 10; d++) {
    const count = questionsToInsert.filter(q => q.difficulty === d).length;
    console.log(`  Difficulty ${d}: ${count} questions`);
  }

  await mongoose.disconnect();
  console.log('\nDone. Database seeded successfully.');
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
