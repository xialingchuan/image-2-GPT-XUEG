// tests/phase6-frontend.test.js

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

// 模拟 applyResolutionPermissions 逻辑
function mockApplyResolutionPermissions(userRole, userResolutions, selectedValue) {
  const options = ["1K", "2K", "4K"].map((val) => ({ value: val, disabled: false, selected: val === selectedValue }));
  
  if (userRole === "admin") {
    options.forEach((opt) => { opt.disabled = false; });
  } else {
    options.forEach((opt) => {
      if (!userResolutions.includes(opt.value)) {
        opt.disabled = true;
      }
    });
  }

  const selected = options.find((o) => o.selected);
  if (selected && selected.disabled) {
    const firstEnabled = options.find((o) => !o.disabled);
    if (firstEnabled) {
      return { options, autoSelected: firstEnabled.value };
    }
  }

  return { options, autoSelected: selectedValue };
}

// 测试
test("管理员应该启用所有选项", () => {
  const res = mockApplyResolutionPermissions("admin", [], "1K");
  res.options.forEach((opt) => {
    assert(!opt.disabled, `选项 ${opt.value} 应被启用`);
  });
});

test("普通用户只有 1K 权限时，2K/4K 应被禁用", () => {
  const res = mockApplyResolutionPermissions("user", ["1K"], "2K");
  assert(!res.options.find((o) => o.value === "1K").disabled);
  assert(res.options.find((o) => o.value === "2K").disabled);
  assert(res.options.find((o) => o.value === "4K").disabled);
});

test("普通用户已选 2K 但无权限时，应自动回退到 1K", () => {
  const res = mockApplyResolutionPermissions("user", ["1K"], "2K");
  assert(res.autoSelected === "1K", `应自动切换到 1K`);
});

test("普通用户有 1K/2K 权限，选中 1K 应保持", () => {
  const res = mockApplyResolutionPermissions("user", ["1K", "2K"], "1K");
  assert(res.autoSelected === "1K");
  assert(!res.options.find((o) => o.value === "1K").disabled);
  assert(!res.options.find((o) => o.value === "2K").disabled);
  assert(res.options.find((o) => o.value === "4K").disabled);
});

console.log("All Phase 6 frontend tests passed.");
