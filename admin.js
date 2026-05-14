const el = {
  root: document.getElementById("root"),
  userTableBody: document.getElementById("userTableBody"),
  createUserBtn: document.getElementById("createUserBtn"),
  userModal: document.getElementById("userModal"),
  userForm: document.getElementById("userForm"),
  modalTitle: document.getElementById("modalTitle"),
  usernameInput: document.getElementById("usernameInput"),
  passwordInput: document.getElementById("passwordInput"),
  passwordWrap: document.getElementById("passwordWrap"),
  roleSelect: document.getElementById("roleSelect"),
  cancelModalBtn: document.getElementById("cancelModalBtn"),
  saveUserBtn: document.getElementById("saveUserBtn"),
};

let users = [];
let editingUserId = null;

// 权限检查
async function checkAdmin() {
  try {
    const res = await fetch("/api/users/me");
    if (!res.ok) {
      window.location.href = "/login";
      return;
    }
    const data = await res.json();
    if (data.user?.role !== "admin") {
      el.root.innerHTML = `<div style="text-align: center; padding: 40px;"><h1>无权访问</h1><p>仅管理员可以访问此页面。</p><a href="/">返回首页</a></div>`;
      return;
    }
    loadUsers();
  } catch (_err) {
    window.location.href = "/login";
  }
}

async function loadUsers() {
  try {
    const res = await fetch("/api/users");
    if (!res.ok) throw new Error("加载失败");
    const data = await res.json();
    users = data.users;
    renderTable();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function renderTable() {
  el.userTableBody.innerHTML = users.map((user) => {
    const roleClass = user.role === "admin" ? "role-admin" : "role-user";
    const statusClass = user.enabled ? "status-active" : "status-disabled";
    const statusText = user.enabled ? "正常" : "已禁用";
    return `
      <tr>
        <td>${escapeHtml(user.username)}</td>
        <td><span class="role-badge ${roleClass}">${user.role === "admin" ? "管理员" : "普通用户"}</span></td>
        <td>${user.resolutions.join(", ") || "-"}</td>
        <td><span class="status-badge ${statusClass}"></span>${statusText}</td>
        <td style="display: flex; gap: 6px; flex-wrap: wrap;">
          ${user.role !== "admin" ? `
            <button class="btn-ghost" onclick="editUser('${user.id}')">编辑</button>
            <button class="btn-warn" onclick="toggleEnabled('${user.id}')">${user.enabled ? "禁用" : "启用"}</button>
            <button class="btn-ghost" onclick="resetPassword('${user.id}')">重置密码</button>
            <button class="btn-danger" onclick="deleteUser('${user.id}')">删除</button>
          ` : '<span style="color: #999;">系统保留</span>'}
        </td>
      </tr>
    `;
  }).join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(msg, type = "info") {
  const t = document.createElement("div");
  t.className = "toast";
  t.style.background = type === "error" ? "#ef4444" : type === "success" ? "#22c55e" : "#1e293b";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function openCreateModal() {
  editingUserId = null;
  el.modalTitle.textContent = "创建用户";
  el.usernameInput.value = "";
  el.usernameInput.disabled = false;
  el.passwordInput.value = "";
  el.passwordWrap.style.display = "block";
  el.roleSelect.value = "user";
  el.userForm.querySelectorAll('input[name="res"]').forEach((cb) => { cb.checked = cb.value === "1K"; });
  el.userModal.style.display = "grid";
}

function closeCreateModal() {
  el.userModal.style.display = "none";
}

async function saveUser(e) {
  e.preventDefault();
  const username = el.usernameInput.value.trim();
  const password = el.passwordInput.value;
  const role = el.roleSelect.value;
  const resolutions = Array.from(el.userForm.querySelectorAll('input[name="res"]:checked')).map((cb) => cb.value);

  if (!editingUserId && (!username || !password)) {
    showToast("请填写用户名和密码", "error");
    return;
  }

  if (!editingUserId) {
    // 创建
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role, resolutions }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "创建失败");
      }
      showToast("用户创建成功", "success");
      closeCreateModal();
      loadUsers();
    } catch (err) {
      showToast(err.message, "error");
    }
  } else {
    // 编辑
    try {
      const res = await fetch(`/api/users/${editingUserId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resolutions }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "更新失败");
      }
      showToast("更新成功", "success");
      closeCreateModal();
      loadUsers();
    } catch (err) {
      showToast(err.message, "error");
    }
  }
}

window.editUser = function(id) {
  const user = users.find((u) => u.id === id);
  if (!user) return;
  editingUserId = id;
  el.modalTitle.textContent = `编辑用户: ${user.username}`;
  el.usernameInput.value = user.username;
  el.usernameInput.disabled = true;
  el.passwordWrap.style.display = "none";
  el.roleSelect.value = user.role;
  el.userForm.querySelectorAll('input[name="res"]').forEach((cb) => {
    cb.checked = user.resolutions.includes(cb.value);
  });
  el.userModal.style.display = "grid";
};

window.toggleEnabled = async function(id) {
  try {
    const res = await fetch(`/api/users/${id}/toggle-enabled`, { method: "POST" });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "操作失败");
    }
    showToast("状态已更新", "success");
    loadUsers();
  } catch (err) {
    showToast(err.message, "error");
  }
};

window.resetPassword = async function(id) {
  try {
    const res = await fetch(`/api/users/${id}/reset-password`, { method: "POST" });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "重置失败");
    }
    const data = await res.json();
    const newPass = data.newPassword;
    showToast(`新密码已生成: ${newPass}`, "success");
    // 尝试复制到剪贴板
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(newPass);
        showToast("密码已复制到剪贴板", "info");
      } catch (_err) {}
    }
  } catch (err) {
    showToast(err.message, "error");
  }
};

window.deleteUser = async function(id) {
  if (!confirm("确定要删除该用户吗？此操作不可恢复。")) return;
  try {
    const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "删除失败");
    }
    showToast("用户已删除", "success");
    loadUsers();
  } catch (err) {
    showToast(err.message, "error");
  }
};

el.createUserBtn.addEventListener("click", openCreateModal);
el.cancelModalBtn.addEventListener("click", closeCreateModal);
el.userForm.addEventListener("submit", saveUser);

// 初始化
checkAdmin();
