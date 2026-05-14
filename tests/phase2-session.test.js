// tests/phase2-session.test.js

function test(name, fn) {
  try {
    fn();
    console.log(`[OK] ${name}`);
  } catch (err) {
    console.error(`[FAIL] ${name}: ${err.message}`);
    process.exit(1);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || "assertion failed");
}

// 模拟 Phase 2 会话逻辑
const sessions = new Map();

function generateUserId(role) {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${role}-${ts}-${rand}`;
}

function createSession(user) {
  const sessionId = generateUserId("sess");
  const session = {
    sessionId,
    userId: user.id,
    username: user.username,
    role: user.role,
    resolutions: user.role === "admin" ? ["1K", "2K", "4K"] : (user.resolutions || []),
    expiresAt: Date.now() + 100, // 100ms for testing expiry
  };
  sessions.set(sessionId, session);
  return session;
}

function getSession(sessionId) {
  if (!sessionId) return null;
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(sessionId);
    return null;
  }
  return session;
}

function destroySession(sessionId) {
  sessions.delete(sessionId);
}

// 测试
test("createSession 应该生成正确的 session 结构", () => {
  const user = { id: "u1", username: "admin", role: "admin" };
  const sess = createSession(user);
  assert(sess.sessionId.startsWith("sess-"));
  assert(sess.role === "admin");
  assert(Array.isArray(sess.resolutions));
  assert(sess.resolutions.length === 3);
  assert(sessions.has(sess.sessionId));
});

test("普通用户 session 应该保留原始 resolutions", () => {
  const user = { id: "u2", username: "user", role: "user", resolutions: ["1K"] };
  const sess = createSession(user);
  assert(sess.resolutions.includes("1K"));
  assert(!sess.resolutions.includes("2K"));
});

test("getSession 应该返回有效 session", () => {
  const user = { id: "u3", username: "test", role: "user", resolutions: ["1K"] };
  const sess = createSession(user);
  const found = getSession(sess.sessionId);
  assert(found && found.username === "test");
});

test("destroySession 应该移除 session", () => {
  const user = { id: "u4", username: "test", role: "user" };
  const sess = createSession(user);
  destroySession(sess.sessionId);
  assert(!sessions.has(sess.sessionId));
  assert(getSession(sess.sessionId) === null);
});

test("session 应该会在过期后失效", (done) => {
  const user = { id: "u5", username: "test", role: "user" };
  const sess = createSession(user);
  assert(getSession(sess.sessionId) !== null);
  
  // 等待过期
  const start = Date.now();
  while (Date.now() - start < 150) {} // 阻塞等待
  
  assert(getSession(sess.sessionId) === null);
});

console.log("All Phase 2 tests passed.");
