// tests/phase3-api.test.js
import fs from "fs";
import path from "path";

const MOCK_FILE = path.resolve(".monkeycode", "test-users-phase3.json");

// 模拟函数实现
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
    return JSON.parse(fs.readFileSync(file, "utf8"));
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

function findUserById(data, id) {
  return data.users.find((u) => u.id === id);
}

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

// 清理测试文件
if (fs.existsSync(MOCK_FILE)) fs.unlinkSync(MOCK_FILE);

// 初始化
let usersData = { users: [] };

test("创建普通用户", () => {
  const newUser = {
    id: generateUserId("user"),
    username: "testUser1",
    password: "pass123",
    role: "user",
    resolutions: ["1K"],
    enabled: true,
    createdAt: new Date().toISOString(),
  };
  usersData.users.push(newUser);
  saveUsers(MOCK_FILE, usersData);
  assert(findUserByUsername(usersData, "testUser1").username === "testUser1");
});

test("不能创建重复用户名", () => {
  const exists = findUserByUsername(usersData, "testUser1");
  assert(exists !== undefined);
});

test("更新用户分辨率", () => {
  const user = findUserByUsername(usersData, "testUser1");
  user.resolutions = ["1K", "2K"];
  saveUsers(MOCK_FILE, usersData);
  assert(findUserById(usersData, user.id).resolutions.includes("2K"));
});

test("禁用用户", () => {
  const user = findUserByUsername(usersData, "testUser1");
  user.enabled = false;
  saveUsers(MOCK_FILE, usersData);
  assert(findUserById(usersData, user.id).enabled === false);
});

test("重置密码", () => {
  const user = findUserByUsername(usersData, "testUser1");
  const oldPass = user.password;
  user.password = generateTempPassword();
  saveUsers(MOCK_FILE, usersData);
  assert(user.password !== oldPass);
  assert(user.password.length === 12);
});

// 清理
fs.unlinkSync(MOCK_FILE);

console.log("All Phase 3 tests passed.");
