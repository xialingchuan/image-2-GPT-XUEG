// tests/phase4-resolution.test.js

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

// 模拟 checkResolutionPermission 逻辑
function mockCheckResolutionPermission(req) {
  const user = req.user;
  if (!user) return { status: 401, error: "未登录" };
  if (user.role === "admin") return { status: 200 };
  
  const requestedResolution = req.body?.input?.resolution || "1K";
  if (!user.resolutions.includes(requestedResolution)) {
    return { 
      status: 403, 
      error: `无权使用 ${requestedResolution} 分辨率，请联系管理员分配权限。` 
    };
  }
  return { status: 200 };
}

// 测试
test("管理员应该可以通过所有分辨率", () => {
  const adminReq = { user: { role: "admin" }, body: { input: { resolution: "4K" } } };
  const res = mockCheckResolutionPermission(adminReq);
  assert(res.status === 200);
});

test("普通用户拥有 1K/2K，请求 2K 应该通过", () => {
  const req = { user: { role: "user", resolutions: ["1K", "2K"] }, body: { input: { resolution: "2K" } } };
  const res = mockCheckResolutionPermission(req);
  assert(res.status === 200);
});

test("普通用户拥有 1K/2K，请求 4K 应该拒绝", () => {
  const req = { user: { role: "user", resolutions: ["1K", "2K"] }, body: { input: { resolution: "4K" } } };
  const res = mockCheckResolutionPermission(req);
  assert(res.status === 403);
  assert(res.error.includes("4K"));
});

test("未登录应该返回 401", () => {
  const req = { user: null, body: {} };
  const res = mockCheckResolutionPermission(req);
  assert(res.status === 401);
});

test("缺失分辨率字段默认使用 1K", () => {
  const req = { user: { role: "user", resolutions: ["1K"] }, body: { input: {} } };
  const res = mockCheckResolutionPermission(req);
  assert(res.status === 200);
});

console.log("All Phase 4 tests passed.");
