import fs from "fs";
import path from "path";

// 简单测试脚本，验证 Phase 1 用户数据层函数逻辑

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

// 模拟函数实现（从 server.js 复制以便单元测试）
const MOCK_USERS_FILE = path.resolve(".monkeycode", "test-users.json");

function generateUserId(role) {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${role}-${ts}-${rand}`;
}

function generateTempPassword() {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let out = "";
  for (let i = 0; i < 12; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function loadUsers(file) {
  try {
    if (!fs.existsSync(file)) return null;
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.users)) return parsed;
    return null;
  } catch {
    return null;
  }
}

function saveUsers(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

function findUserByUsername(data, username) {
  return data.users.find((u) => u.username === username);
}

// 测试用例
test("generateUserId 应该返回正确格式", () => {
  const id = generateUserId("user");
  assert(id.startsWith("user-"), "ID 前缀错误");
  assert(id.length > 10, "ID 长度太短");
});

test("generateTempPassword 应该返回 12 位随机密码", () => {
  const p1 = generateTempPassword();
  const p2 = generateTempPassword();
  assert(p1.length === 12, "密码长度错误");
  assert(p1 !== p2, "两次生成的密码不应相同");
});

test("loadUsers 在文件不存在时应返回 null", () => {
  assert(loadUsers(MOCK_USERS_FILE) === null, "应返回 null");
});

test("saveUsers 和 loadUsers 应保持一致", () => {
  const mockData = { users: [{ username: "test" }] };
  saveUsers(MOCK_USERS_FILE, mockData);
  const loaded = loadUsers(MOCK_USERS_FILE);
  assert(loaded.users.length === 1, "用户数量不一致");
  assert(loaded.users[0].username === "test", "用户名不一致");
  fs.unlinkSync(MOCK_USERS_FILE);
});

test("findUserByUsername 应能找到用户", () => {
  const data = { users: [{ username: "admin" }, { username: "user1" }] };
  const found = findUserByUsername(data, "user1");
  assert(found && found.username === "user1", "应找到 user1");
  assert(findUserByUsername(data, "missing") === undefined, "不应找到不存在用户");
});

console.log("All Phase 1 tests passed.");
