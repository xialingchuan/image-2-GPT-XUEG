const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const JSZip = require("jszip");
const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");

function loadDotEnv() {
  const envPath = path.resolve(".env");
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, "utf8");
    raw.split(/\r?\n/).forEach((line) => {
      const trimmed = String(line || "").trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const idx = trimmed.indexOf("=");
      if (idx <= 0) return;
      const key = trimmed.slice(0, idx).trim();
      if (!key || process.env[key] !== undefined) return;
      let val = trimmed.slice(idx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    });
  } catch (_err) {
    // ignore env parse errors
  }
}

loadDotEnv();

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

const PORT = Number(process.env.PORT || 8000);
const KIE_API_KEY = process.env.KIE_API_KEY || "";
const KIE_CREATE_TASK_URL = process.env.KIE_CREATE_TASK_URL || "https://api.kie.ai/api/v1/jobs/createTask";
const KIE_TASK_DETAIL_URL = process.env.KIE_TASK_DETAIL_URL || "https://api.kie.ai/api/v1/jobs/recordInfo";
const KIE_FILE_UPLOAD_URL = process.env.KIE_FILE_UPLOAD_URL || "https://kieai.redpandaai.co/api/file-stream-upload";
const REMOVE_BG_API_KEY = process.env.REMOVE_BG_API_KEY || "";
const PSD_MONTHLY_LIMIT = 50;
const USERS_FILE = path.resolve(".monkeycode", "users.json");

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

function loadUsers() {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      return null;
    }
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.users)) {
      return parsed;
    }
    return null;
  } catch (_err) {
    return null;
  }
}

function saveUsers(data) {
  const dir = path.dirname(USERS_FILE);
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (_err) {
    // Vercel 等无服务器环境可能无法写入文件，此时仅保留内存数据
  }
}

function findUserByUsername(data, username) {
  return data.users.find((u) => u.username === username);
}

function initUsersFile() {
  let data = loadUsers();
  if (data) return data;

  const defaultAdmin = {
    id: generateUserId("admin"),
    username: process.env.LOGIN_USERNAME || "admin",
    password: process.env.LOGIN_PASSWORD || "Admin123456",
    role: "admin",
    resolutions: ["1K", "2K", "4K"],
    enabled: true,
    createdAt: new Date().toISOString(),
  };

  data = { users: [defaultAdmin] };
  saveUsers(data);
  return data;
}

let usersData = initUsersFile();

const JWT_SECRET = process.env.JWT_SECRET || "xuege-jwt-secret-key-2026";
const JWT_COOKIE_NAME = "xuege_jwt";
const JWT_EXPIRES_IN = "7d";

function createJwtToken(user) {
  const payload = {
    userId: user.id,
    username: user.username,
    role: user.role,
    resolutions: user.role === "admin" ? ["1K", "2K", "4K"] : (user.resolutions || []),
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function verifyJwtToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (_err) {
    return null;
  }
}

function setJwtCookie(res, token) {
  const maxAge = 7 * 24 * 60 * 60;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${JWT_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`,
  );
}

function clearJwtCookie(res) {
  res.setHeader("Set-Cookie", `${JWT_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function currentMonthKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function readPsdUsage() {
  const fallback = { month: currentMonthKey(), used: 0, limit: PSD_MONTHLY_LIMIT };
  try {
    if (!fs.existsSync(PSD_USAGE_FILE)) return fallback;
    const raw = fs.readFileSync(PSD_USAGE_FILE, "utf8");
    const data = JSON.parse(raw || "{}");
    const month = String(data?.month || fallback.month);
    const used = Number(data?.used || 0);
    if (month !== fallback.month) return fallback;
    return {
      month,
      used: Number.isFinite(used) && used >= 0 ? used : 0,
      limit: PSD_MONTHLY_LIMIT,
    };
  } catch (_err) {
    return fallback;
  }
}

function writePsdUsage(usage) {
  const dir = path.dirname(PSD_USAGE_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(PSD_USAGE_FILE, JSON.stringify(usage, null, 2), "utf8");
}

function increasePsdUsage() {
  const current = readPsdUsage();
  const next = {
    month: current.month,
    used: current.used + 1,
    limit: PSD_MONTHLY_LIMIT,
  };
  writePsdUsage(next);
  return next;
}

app.use(express.json({ limit: "2mb" }));

function parseCookies(cookieHeader) {
  const out = {};
  String(cookieHeader || "").split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx <= 0) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) return;
    out[key] = decodeURIComponent(val);
  });
  return out;
}

function requireLogin(req, res, next) {
  const cookies = parseCookies(req.headers.cookie || "");
  const token = cookies[JWT_COOKIE_NAME];
  const payload = verifyJwtToken(token);
  
  if (!payload) {
    if (req.path.startsWith("/api/")) {
      return res.status(401).json({ error: "未登录，请先访问 /login 完成登录" });
    }
    return res.redirect("/login");
  }
  
  const user = findUserByUsername(usersData, payload.username);
  if (!user || !user.enabled) {
    clearJwtCookie(res);
    if (req.path.startsWith("/api/")) {
      return res.status(403).json({ error: "账号已禁用或不存在" });
    }
    return res.redirect("/login");
  }
  
  req.user = {
    id: user.id,
    username: user.username,
    role: user.role,
    resolutions: user.role === "admin" ? ["1K", "2K", "4K"] : (user.resolutions || []),
  };
  
  return next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "仅管理员可访问此接口" });
  }
  return next();
}

function checkResolutionPermission(req, res, next) {
  const user = req.user;
  if (!user) return res.status(401).json({ error: "未登录" });
  if (user.role === "admin") return next();
  
  const requestedResolution = req.body?.input?.resolution || "1K";
  if (!user.resolutions.includes(requestedResolution)) {
    return res.status(403).json({ 
      error: `无权使用 ${requestedResolution} 分辨率，请联系管理员分配权限。` 
    });
  }
  next();
}

const LOGIN_PAGE_HTML = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>登录 - XUEGE电商中心AI Agent</title>
    <style>
      body { margin: 0; font-family: "Manrope", "PingFang SC", "Microsoft YaHei", sans-serif; background: linear-gradient(140deg, #eef6ff, #dfeeff); color: #1e2a3a; }
      .wrap { min-height: 100vh; display: grid; place-items: center; padding: 20px; }
      .card { width: min(420px, 92vw); background: #fff; border: 1px solid #cfe1f5; border-radius: 16px; padding: 22px; box-shadow: 0 14px 40px rgba(33, 92, 168, 0.12); }
      h1 { margin: 0 0 8px; font-size: 1.3rem; }
      p { margin: 0 0 14px; color: #5f738c; font-size: 0.9rem; }
      label { display: block; margin: 10px 0 6px; color: #315072; font-size: 0.9rem; }
      input { width: 100%; box-sizing: border-box; border: 1px solid #cfe1f5; border-radius: 10px; padding: 10px 11px; }
      button { margin-top: 14px; width: 100%; border: none; border-radius: 999px; padding: 10px 14px; background: #2b7de9; color: #fff; cursor: pointer; }
      .err { margin: 8px 0 0; color: #c4382b; min-height: 20px; font-size: 0.85rem; }
    </style>
  </head>
  <body>
    <main class="wrap">
      <section class="card">
        <h1>请先登录</h1>
        <p>未登录无法进入应用界面。</p>
        <form id="loginForm">
          <label for="username">用户名</label>
          <input id="username" name="username" type="text" autocomplete="username" required />
          <label for="password">密码</label>
          <input id="password" name="password" type="password" autocomplete="current-password" required />
          <button type="submit">登录并进入应用</button>
          <div id="err" class="err"></div>
        </form>
      </section>
    </main>
    <script>
      const form = document.getElementById("loginForm");
      const err = document.getElementById("err");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        err.textContent = "";
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const res = await fetch("/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          err.textContent = data.error || "登录失败";
          return;
        }
        location.href = "/";
      });
    </script>
  </body>
</html>`;

app.get("/login", (req, res) => {
  const cookies = parseCookies(req.headers.cookie || "");
  const payload = verifyJwtToken(cookies[JWT_COOKIE_NAME]);
  if (payload) return res.redirect("/");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.send(LOGIN_PAGE_HTML);
});

app.post("/auth/login", (req, res) => {
  const username = String(req.body?.username || "").trim();
  const password = String(req.body?.password || "");
  
  const user = findUserByUsername(usersData, username);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "用户名或密码错误" });
  }
  if (!user.enabled) {
    return res.status(403).json({ error: "账号已被禁用，请联系管理员" });
  }
  
  const token = createJwtToken(user);
  setJwtCookie(res, token);
  return res.json({ ok: true, role: user.role });
});

app.post("/auth/logout", (req, res) => {
  clearJwtCookie(res);
  return res.json({ ok: true });
});

app.get("/admin", requireLogin, requireAdmin, (req, res) => {
  res.sendFile(path.resolve("admin.html"));
});

// Vercel 环境下静态文件由 vercel.json 路由处理
if (!process.env.VERCEL) {
  app.use(requireLogin);
  app.use(express.static("."));
}

function ensureKieApiKey() {
  if (!KIE_API_KEY) {
    const err = new Error("服务端未配置 KIE_API_KEY");
    err.statusCode = 500;
    throw err;
  }
}

async function uploadToKieFileService(file, authorization, uploadPath = "images/user-uploads") {
  const form = new FormData();
  form.append("file", file.buffer, {
    filename: file.originalname,
    contentType: file.mimetype || "application/octet-stream",
  });
  form.append("uploadPath", uploadPath);
  form.append("fileName", file.originalname);

  const response = await axios.post(KIE_FILE_UPLOAD_URL, form, {
    headers: {
      ...form.getHeaders(),
      Authorization: authorization,
    },
    maxBodyLength: Infinity,
    timeout: 60000,
    validateStatus: () => true,
  });

  const payload = response.data?.data || {};
  const successFlag =
    response.data?.success === true ||
    response.data?.code === 200 ||
    /success/i.test(String(response.data?.msg || ""));
  const fileUrl = payload.fileUrl || payload.url || payload.downloadUrl || "";

  if (response.status < 200 || response.status >= 300 || !successFlag || !fileUrl) {
    const msg = response.data?.msg || `HTTP ${response.status}`;
    const brief = JSON.stringify(response.data || {});
    throw new Error(`Kie 文件上传失败: ${msg}; response=${brief}`);
  }

  return {
    fileUrl,
    downloadUrl: payload.downloadUrl || payload.fileUrl || "",
    fileId: payload.fileId || "",
    expiresAt: payload.expiresAt || "",
  };
}

app.post("/api/upload", upload.any(), async (req, res) => {
  try {
    const authorization = resolveBearer(req);
    if (!authorization) {
      return res.status(400).json({ error: "缺少 Kie API Key。请在前端填写 API Key 或配置服务端 KIE_API_KEY。" });
    }
    const files = Array.isArray(req.files) ? req.files : [];
    const preferredField = String(req.body?.fieldName || "file").trim() || "file";
    const pickedFile = files.find((f) => f?.fieldname === preferredField) || files[0];
    if (!pickedFile) {
      const fieldHints = files.map((f) => f?.fieldname).filter(Boolean).join(", ") || "(none)";
      return res.status(400).json({ error: `缺少上传文件。期望字段: ${preferredField}；收到字段: ${fieldHints}` });
    }

    const uploadPath = String(req.body?.uploadPath || "images/user-uploads");
    const uploaded = await uploadToKieFileService(pickedFile, authorization, uploadPath);

    return res.json({
      url: uploaded.fileUrl,
      downloadUrl: uploaded.downloadUrl,
      fileId: uploaded.fileId,
      expiresAt: uploaded.expiresAt,
      note: "文件来自 Kie 临时上传服务，默认 3 天过期。",
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.response?.data || error.message || "上传失败";
    return res.status(statusCode).json({ error: String(message) });
  }
});

function resolveBearer(req) {
  const incoming = req.headers.authorization || "";
  if (incoming.startsWith("Bearer ")) return incoming;
  if (KIE_API_KEY) return `Bearer ${KIE_API_KEY}`;
  return "";
}

app.post("/api/create-task", checkResolutionPermission, async (req, res) => {
  try {
    const authorization = resolveBearer(req);
    if (!authorization) {
      return res.status(400).json({ error: "缺少 Kie API Key。请在前端填写 API Key 或配置服务端 KIE_API_KEY。" });
    }

    const response = await axios.post(KIE_CREATE_TASK_URL, req.body, {
      headers: {
        Authorization: authorization,
        "Content-Type": "application/json",
        "X-DashScope-OssResourceResolve": "enable",
      },
      timeout: 30000,
      validateStatus: () => true,
    });

    return res.status(response.status).json(response.data);
  } catch (error) {
    const message = error.response?.data || error.message || "创建任务失败";
    return res.status(500).json({ error: String(message) });
  }
});

app.get("/api/task-detail", async (req, res) => {
  try {
    const authorization = resolveBearer(req);
    if (!authorization) {
      return res.status(400).json({ error: "缺少 Kie API Key。请在前端填写 API Key 或配置服务端 KIE_API_KEY。" });
    }
    const taskId = String(req.query.taskId || "").trim();
    if (!taskId) {
      return res.status(400).json({ error: "缺少 taskId" });
    }

    let response = await axios.get(KIE_TASK_DETAIL_URL, {
      headers: {
        Authorization: authorization,
        "X-DashScope-OssResourceResolve": "enable",
      },
      params: { taskId },
      timeout: 30000,
      validateStatus: () => true,
    });

    if (response.status === 404 && KIE_TASK_DETAIL_URL.includes("recordInfo")) {
      response = await axios.get("https://api.kie.ai/api/v1/jobs/getTaskDetail", {
        headers: {
          Authorization: authorization,
          "X-DashScope-OssResourceResolve": "enable",
        },
        params: { taskId },
        timeout: 30000,
        validateStatus: () => true,
      });
    }

    return res.status(response.status).json(response.data);
  } catch (error) {
    const message = error.response?.data || error.message || "查询任务失败";
    return res.status(500).json({ error: String(message) });
  }
});

app.get("/api/health", (_req, res) => {
  const psdUsage = readPsdUsage();
  res.json({
    ok: true,
    service: "upload-proxy",
    checks: {
      kieApiKeyConfigured: Boolean(KIE_API_KEY),
      kieFileUploadUrl: KIE_FILE_UPLOAD_URL,
      removeBgConfigured: Boolean(REMOVE_BG_API_KEY),
      psdUsageMonth: psdUsage.month,
      psdMonthlyUsage: psdUsage.used,
      psdMonthlyLimit: psdUsage.limit,
    },
  });
});

app.get("/api/psd-usage", (_req, res) => {
  const usage = readPsdUsage();
  return res.json({ ok: true, ...usage });
});

app.post("/api/download-zip", async (req, res) => {
  try {
    const rawSku = String(req.body?.sku || "").trim() || "images";
    const sku = rawSku.replace(/[\\/:*?"<>|\s]+/g, "-");
    const urls = Array.isArray(req.body?.urls) ? req.body.urls.filter(Boolean) : [];
    if (!urls.length) {
      return res.status(400).json({ error: "缺少 urls" });
    }

    const useRealCutout = String(req.body?.useRealCutout || "on") !== "off";
    const zip = new JSZip();
    let added = 0;
    for (let i = 0; i < urls.length; i += 1) {
      const url = String(urls[i]);
      const resp = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 30000,
        validateStatus: () => true,
      });
      if (resp.status < 200 || resp.status >= 300) continue;
      zip.file(`${sku}-${String(i + 1).padStart(2, "0")}.jpg`, Buffer.from(resp.data));
      added += 1;
    }

    if (!added) {
      return res.status(400).json({ error: "没有可打包的有效图片 URL" });
    }

    const content = await zip.generateAsync({ type: "nodebuffer" });
    const zipName = `${sku}.zip`;
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", `attachment; filename="${zipName}"`);
    return res.send(content);
  } catch (error) {
    const message = error.message || "打包失败";
    return res.status(500).json({ error: String(message) });
  }
});

app.post("/api/download-file", async (req, res) => {
  try {
    const url = String(req.body?.url || "").trim();
    const rawName = String(req.body?.filename || "image.jpg").trim() || "image.jpg";
    const safeName = rawName.replace(/[\\/:*?"<>|\s]+/g, "-");
    if (!url) {
      return res.status(400).json({ error: "缺少 url" });
    }

    const response = await axios.get(url, {
      responseType: "arraybuffer",
      timeout: 30000,
      validateStatus: () => true,
    });
    if (response.status < 200 || response.status >= 300) {
      return res.status(400).json({ error: `拉取文件失败: HTTP ${response.status}` });
    }

    res.setHeader("Content-Type", response.headers["content-type"] || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${safeName}"`);
    return res.send(Buffer.from(response.data));
  } catch (error) {
    const message = error.message || "下载失败";
    return res.status(500).json({ error: String(message) });
  }
});

app.post("/api/ocr-size-table", async (req, res) => {
  try {
    ensureKieApiKey();
    const imageUrl = String(req.body?.imageUrl || "").trim();
    if (!imageUrl) {
      return res.status(400).json({ error: "缺少 imageUrl" });
    }

    const prompt = "你是服装尺码表OCR助手。请从图片中提取尺码表，输出严格JSON，格式为: {\"unit\":\"cm\",\"sizeKey\":\"尺码\",\"rows\":[{\"尺码\":\"36\",\"衣长\":65.5,\"袖长\":27,\"胸围\":96,\"肩宽\":44,\"袖宽\":33,\"袖口\":32}] }。要求: 1) 仅输出JSON，不要markdown；2) 字段名尽量使用中文；3) 数值转为数字；4) 若单位不明确默认cm；5) 无法识别字段可省略，不要编造。";

    const body = {
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
      temperature: 0,
    };

    const response = await axios.post("https://api.kie.ai/v1/chat/completions", body, {
      headers: {
        Authorization: `Bearer ${KIE_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 60000,
      validateStatus: () => true,
    });

    if (response.status < 200 || response.status >= 300) {
      const msg = JSON.stringify(response.data || {});
      return res.status(response.status).json({ error: `OCR 请求失败: ${msg}` });
    }

    const text = response.data?.choices?.[0]?.message?.content || "";
    const jsonText = String(text)
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```/i, "")
      .replace(/```$/, "")
      .trim();
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (_err) {
      return res.status(400).json({ error: "OCR 返回内容不是有效JSON", raw: text });
    }

    return res.json({ ok: true, data: parsed, raw: text });
  } catch (error) {
    const message = error.response?.data || error.message || "OCR 失败";
    return res.status(500).json({ error: String(message) });
  }
});

app.post("/api/export-psd-pack", async (req, res) => {
  try {
    const rawSku = String(req.body?.sku || "").trim() || "psd-pack";
    const sku = rawSku.replace(/[\\/:*?"<>|\s]+/g, "-");
    const urls = Array.isArray(req.body?.urls) ? req.body.urls.filter(Boolean) : [];
    if (!urls.length) {
      return res.status(400).json({ error: "缺少 urls" });
    }
    const useRealCutout = String(req.body?.useRealCutout || "off") === "on";
    if (!useRealCutout) {
      return res.status(400).json({ error: "当前未开启创建PSD分层文件" });
    }

    const usage = readPsdUsage();
    if (usage.used >= usage.limit) {
      return res.status(429).json({
        error: `本月PSD分层文件额度已用完（${usage.used}/${usage.limit}）`,
      });
    }

    const zip = new JSZip();
    let added = 0;

    async function tryBuildSubjectLayer(imageBuffer, indexText) {
      if (!useRealCutout) {
        return {
          ok: false,
          subject: imageBuffer,
          background: imageBuffer,
          note: `#${indexText}: 已关闭真实抠图，使用占位分层`,
        };
      }

      if (!REMOVE_BG_API_KEY) {
        return {
          ok: false,
          subject: imageBuffer,
          background: imageBuffer,
          note: `#${indexText}: 未配置 REMOVE_BG_API_KEY，使用占位分层`,
        };
      }

      const rbForm = new FormData();
      rbForm.append("image_file", imageBuffer, {
        filename: `source-${indexText}.png`,
        contentType: "image/png",
      });
      rbForm.append("size", "auto");
      rbForm.append("format", "png");

      const rbResp = await axios.post("https://api.remove.bg/v1.0/removebg", rbForm, {
        headers: {
          ...rbForm.getHeaders(),
          "X-Api-Key": REMOVE_BG_API_KEY,
        },
        responseType: "arraybuffer",
        timeout: 60000,
        validateStatus: () => true,
      });

      if (rbResp.status < 200 || rbResp.status >= 300) {
        const msg = Buffer.from(rbResp.data || []).toString("utf8").slice(0, 200);
        return {
          ok: false,
          subject: imageBuffer,
          background: imageBuffer,
          note: `#${indexText}: 抠图失败，回退占位分层（${msg || `HTTP ${rbResp.status}`})`,
        };
      }

      return {
        ok: true,
        subject: Buffer.from(rbResp.data),
        background: imageBuffer,
        note: `#${indexText}: 抠图成功，生成真实前景层`,
      };
    }

    const notes = [];
    for (let i = 0; i < urls.length; i += 1) {
      const url = String(urls[i]);
      const resp = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 30000,
        validateStatus: () => true,
      });
      if (resp.status < 200 || resp.status >= 300) continue;
      const idx = String(i + 1).padStart(2, "0");
      const source = Buffer.from(resp.data);
      const layered = await tryBuildSubjectLayer(source, idx);
      notes.push(layered.note);
      zip.file(`${sku}/flattened/${sku}-${idx}.png`, source);
      zip.file(`${sku}/layers/${sku}-${idx}-background.png`, layered.background);
      zip.file(`${sku}/layers/${sku}-${idx}-subject.png`, layered.subject);
      added += 1;
    }

    zip.file(`${sku}/README.txt`, [
      "该素材包用于二次编辑：flattened 为底图，layers 为可编辑层素材。",
      "当开启真实抠图且配置 REMOVE_BG_API_KEY 时，subject.png 为真实抠图前景层；否则会回退为占位分层。",
      ...notes,
    ].join("\n"));

    if (!added) {
      return res.status(400).json({ error: "没有可导出的有效图片 URL" });
    }

    const content = await zip.generateAsync({ type: "nodebuffer" });
    const latestUsage = increasePsdUsage();
    const packName = `${sku}-psd-pack.zip`;
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", `attachment; filename="${packName}"`);
    res.setHeader("X-PSD-Usage", String(latestUsage.used));
    res.setHeader("X-PSD-Limit", String(latestUsage.limit));
    return res.send(content);
  } catch (error) {
    const message = error.message || "导出PSD素材包失败";
    return res.status(500).json({ error: String(message) });
  }
});

// --- 用户管理 API (Phase 3) ---

function findUserById(id) {
  return usersData.users.find((u) => u.id === id);
}

app.get("/api/users/me", (req, res) => {
  return res.json({ ok: true, user: req.user });
});

// 获取用户列表
app.get("/api/users", requireAdmin, (req, res) => {
  const sanitized = usersData.users.map((u) => {
    const { password, ...rest } = u;
    return { ...rest, password: undefined };
  });
  return res.json({ users: sanitized });
});

// 创建用户
app.post("/api/users", requireAdmin, (req, res) => {
  const { username, password, role, resolutions } = req.body;
  const cleanUsername = String(username || "").trim();
  const cleanPassword = String(password || "");

  if (!cleanUsername || !cleanPassword) {
    return res.status(400).json({ error: "用户名和密码不能为空" });
  }

  if (findUserByUsername(usersData, cleanUsername)) {
    return res.status(400).json({ error: "用户名已存在" });
  }

  const isAdmin = role === "admin";
  const newUser = {
    id: generateUserId(isAdmin ? "admin" : "user"),
    username: cleanUsername,
    password: cleanPassword,
    role: isAdmin ? "admin" : "user",
    resolutions: isAdmin ? ["1K", "2K", "4K"] : (Array.isArray(resolutions) && resolutions.length ? resolutions : ["1K"]),
    enabled: true,
    createdAt: new Date().toISOString(),
  };

  usersData.users.push(newUser);
  saveUsers(usersData);

  const { password: _, ...safeUser } = newUser;
  return res.status(201).json({ ok: true, user: safeUser });
});

// 更新用户信息
app.patch("/api/users/:id", requireAdmin, (req, res) => {
  const userId = req.params.id;
  const user = findUserById(userId);
  if (!user) return res.status(404).json({ error: "用户不存在" });

  // 禁止修改管理员账号
  if (user.role === "admin") {
    return res.status(403).json({ error: "不能修改管理员账号信息" });
  }

  const { resolutions, enabled } = req.body;
  if (resolutions !== undefined) {
    user.resolutions = Array.isArray(resolutions) && resolutions.length ? resolutions : ["1K"];
  }
  if (enabled !== undefined) {
    user.enabled = Boolean(enabled);
  }

  saveUsers(usersData);
  return res.json({ ok: true });
});

// 删除用户
app.delete("/api/users/:id", requireAdmin, (req, res) => {
  const userId = req.params.id;
  const index = usersData.users.findIndex((u) => u.id === userId);
  if (index === -1) return res.status(404).json({ error: "用户不存在" });

  const user = usersData.users[index];
  if (user.role === "admin") {
    return res.status(400).json({ error: "不能删除管理员账号" });
  }

  usersData.users.splice(index, 1);
  saveUsers(usersData);
  return res.json({ ok: true });
});

// 重置密码
app.post("/api/users/:id/reset-password", requireAdmin, (req, res) => {
  const userId = req.params.id;
  const user = findUserById(userId);
  if (!user) return res.status(404).json({ error: "用户不存在" });

  const newPass = generateTempPassword();
  user.password = newPass;
  saveUsers(usersData);

  // 如果是当前登录用户重置自己，更新 session？这里暂时不处理踢出，下次登录生效
  // 或者销毁该用户的所有 session？设计文档要求“重置后新密码生效”
  
  return res.json({ ok: true, newPassword: newPass });
});

// 禁用/启用用户
app.post("/api/users/:id/toggle-enabled", requireAdmin, (req, res) => {
  const userId = req.params.id;
  const user = findUserById(userId);
  if (!user) return res.status(404).json({ error: "用户不存在" });

  if (user.role === "admin") {
    return res.status(400).json({ error: "不能禁用管理员账号" });
  }

  user.enabled = !user.enabled;
  saveUsers(usersData);

  // JWT 是无状态的，无法主动销毁。禁用后用户下次请求会被拦截。
  return res.json({ ok: true, enabled: user.enabled });
});
// --- End User Management API ---

// Vercel 部署：导出 app；本地开发：启动监听
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;

// Vercel 需要默认导出
module.exports.default = app;
