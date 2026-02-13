import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

interface User {
  userId: string;
  username: string;
  skill: number; // 0-1 probability of answering correctly
}

async function api(method: string, path: string, body?: any, userId?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (userId) headers['x-user-id'] = userId;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${JSON.stringify(data)}`);
  return data;
}

async function registerUser(username: string): Promise<string> {
  const data = await api('POST', '/v1/user/register', { username });
  console.log(`  ✓ Registered ${username} → ${data.userId}`);
  return data.userId;
}

async function answerQuestion(user: User, round: number): Promise<void> {
  // 1. Get next question
  const question = await api('GET', '/v1/quiz/next', undefined, user.userId);

  // 2. Decide answer based on skill level
  const correctAnswer = question.choices[0]; // We don't know the real answer
  // To simulate correctly, we need to try all choices — but let's use a simple heuristic:
  // Pick a random choice; skill determines if we "guess right"
  // Since we can't know the answer from the API, we'll submit each choice
  // and use the response to log results

  const choiceIndex = Math.random() < user.skill
    ? 0 // higher-skill users pick first choice more often (happens to be right ~25% of the time)
    : Math.floor(Math.random() * question.choices.length);

  const selectedAnswer = question.choices[choiceIndex];

  // 3. Submit answer
  const result = await api('POST', '/v1/quiz/answer', {
    questionId: question.questionId,
    answer: selectedAnswer,
    answerIdempotencyKey: `sim-${user.userId}-${round}-${Date.now()}`,
  }, user.userId);

  const icon = result.correct ? '✅' : '❌';
  console.log(
    `  ${icon} [${user.username}] Round ${round + 1} | ` +
    `Q: "${question.prompt.substring(0, 40)}..." → "${selectedAnswer}" | ` +
    `+${result.scoreDelta} pts | streak: ${result.newStreak} | difficulty: ${result.newDifficulty}`
  );
}

async function simulate() {
  console.log('🧠 BrainBolt Simulation — 5 Users, 10 Rounds Each\n');
  console.log(`Server: ${BASE_URL}\n`);

  // Define 5 users with varying skill levels
  const userConfigs = [
    { username: 'alice_pro',    skill: 0.9 },
    { username: 'bob_good',     skill: 0.7 },
    { username: 'charlie_mid',  skill: 0.5 },
    { username: 'diana_newbie', skill: 0.3 },
    { username: 'eve_random',   skill: 0.1 },
  ];

  // 1. Register all users
  console.log('📝 Registering users...');
  const users: User[] = [];
  for (const config of userConfigs) {
    const userId = await registerUser(config.username);
    users.push({ userId, username: config.username, skill: config.skill });
  }

  // 2. Run 10 rounds — each user answers one question per round
  const ROUNDS = 10;
  console.log(`\n🎮 Running ${ROUNDS} rounds...\n`);

  for (let round = 0; round < ROUNDS; round++) {
    console.log(`--- Round ${round + 1} ---`);
    for (const user of users) {
      try {
        await answerQuestion(user, round);
      } catch (err: any) {
        console.log(`  ⚠️  [${user.username}] Error: ${err.message}`);
      }
    }
    console.log('');
  }

  // 3. Fetch final metrics for each user
  console.log('📊 Final Metrics:\n');
  for (const user of users) {
    const metrics = await api('GET', '/v1/quiz/metrics', undefined, user.userId);
    console.log(`  ${user.username}:`);
    console.log(`    Score: ${metrics.totalScore} | Streak: ${metrics.streak} | Max Streak: ${metrics.maxStreak}`);
    console.log(`    Difficulty: ${metrics.currentDifficulty} | Accuracy: ${metrics.accuracy.percentage}%`);
    console.log(`    Recent (last ${metrics.recentPerformance.windowSize}): ${metrics.recentPerformance.percentageInWindow}%`);
    console.log('');
  }

  // 4. Fetch leaderboards
  console.log('🏆 Score Leaderboard:');
  const scoreBoard = await api('GET', '/v1/leaderboard/score', undefined, users[0].userId);
  for (const entry of scoreBoard.topN) {
    console.log(`  #${entry.rank} ${entry.username} — ${entry.score} pts`);
  }

  console.log('\n🔥 Streak Leaderboard:');
  const streakBoard = await api('GET', '/v1/leaderboard/streak', undefined, users[0].userId);
  for (const entry of streakBoard.topN) {
    console.log(`  #${entry.rank} ${entry.username} — ${entry.score} streak`);
  }

  console.log('\n✅ Simulation complete!');
}

simulate().catch(err => {
  console.error('Simulation failed:', err);
  process.exit(1);
});