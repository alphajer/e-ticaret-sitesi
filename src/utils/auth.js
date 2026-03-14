import { loadJSON, removeKey, saveJSON } from "./storage";

export const AUTH_USERS_KEY = "auth:users:v2";
export const AUTH_SESSION_KEY = "auth:session:v2";
export const AUTH_OTP_KEY = "auth:otp:v2";
export const AUTH_PENDING_USER_KEY = "auth:pendingUser:v2";
export const AUTH_PENDING_LOGIN_KEY = "auth:pendingLogin:v2";

const OTP_TTL_MS = 5 * 60 * 1000;
const DEV_OTP_CODE = "123456";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function randomOtp() {
  const value = Math.floor(Math.random() * 1000000);
  return String(value).padStart(6, "0");
}

function createSessionId(prefix = "otp") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowISO() {
  return new Date().toISOString();
}

function getUsers() {
  return loadJSON(AUTH_USERS_KEY, []);
}

function saveUsers(users) {
  saveJSON(AUTH_USERS_KEY, users);
}

function getOtpRecord() {
  return loadJSON(AUTH_OTP_KEY, null);
}

function isExpired(expiresAt) {
  return Date.now() > Number(expiresAt || 0);
}

function clearOtp() {
  removeKey(AUTH_OTP_KEY);
}

function clearPendingOnly() {
  removeKey(AUTH_PENDING_USER_KEY);
  removeKey(AUTH_PENDING_LOGIN_KEY);
}

function clearOtpAndPending() {
  clearOtp();
  clearPendingOnly();
}

function getPendingRecord() {
  const pendingUser = loadJSON(AUTH_PENDING_USER_KEY, null);
  if (pendingUser?.email) {
    return { type: "register", data: pendingUser };
  }
  const pendingLogin = loadJSON(AUTH_PENDING_LOGIN_KEY, null);
  if (pendingLogin?.email) {
    return { type: "login", data: pendingLogin };
  }
  return null;
}

function sanitizePending() {
  const pending = getPendingRecord();
  if (!pending) {
    clearOtp();
    return null;
  }

  const otp = getOtpRecord();
  if (!otp) {
    clearPendingOnly();
    return null;
  }

  if (isExpired(otp.expiresAt)) {
    clearOtpAndPending();
    return null;
  }

  const normalizedPendingEmail = normalizeEmail(pending.data.email);
  if (
    normalizeEmail(otp.email) !== normalizedPendingEmail ||
    otp.purpose !== pending.type ||
    String(otp.sessionId || "") !== String(pending.data.otpSessionId || "")
  ) {
    clearOtpAndPending();
    return null;
  }

  return {
    type: pending.type,
    email: normalizedPendingEmail,
    otpSessionId: otp.sessionId,
    otpRequestedAt: Number(otp.requestedAt || Date.now()),
    expiresAt: Number(otp.expiresAt || Date.now()),
  };
}

export function hashPassword(email, password) {
  return btoa(`${normalizeEmail(email)}:${String(password || "")}`);
}

export function getSession() {
  return loadJSON(AUTH_SESSION_KEY, null);
}

export function getCurrentUser() {
  const session = getSession();
  if (!session?.userId) return null;
  const users = getUsers();
  return users.find((user) => user.id === session.userId) || null;
}

export function setCurrentUser(user) {
  if (!user?.id) return;
  saveJSON(AUTH_SESSION_KEY, {
    userId: user.id,
    email: user.email || "",
    createdAt: nowISO(),
  });
}

export function clearCurrentUser() {
  removeKey(AUTH_SESSION_KEY);
}

export function getPendingAuth() {
  return sanitizePending();
}

export function getAuthSnapshot() {
  const session = getSession();
  const user = getCurrentUser();
  const pending = sanitizePending();

  if (session?.userId && user?.id) {
    return {
      mode: "logged_in",
      pendingEmail: null,
      otpRequestedAt: null,
      otpSessionId: null,
      pendingType: null,
      user,
      session,
    };
  }

  if (pending) {
    return {
      mode: "pending_otp",
      pendingEmail: pending.email,
      otpRequestedAt: pending.otpRequestedAt,
      otpSessionId: pending.otpSessionId,
      pendingType: pending.type,
      user: null,
      session: null,
    };
  }

  return {
    mode: "guest",
    pendingEmail: null,
    otpRequestedAt: null,
    otpSessionId: null,
    pendingType: null,
    user: null,
    session: null,
  };
}

export function getOtpHint() {
  return import.meta.env.DEV ? DEV_OTP_CODE : "";
}

export function createOtp({ email, purpose }) {
  const normalizedEmail = normalizeEmail(email);
  const code = import.meta.env.DEV ? DEV_OTP_CODE : randomOtp();
  const requestedAt = Date.now();
  const sessionId = createSessionId(purpose);
  const payload = {
    email: normalizedEmail,
    code,
    purpose,
    sessionId,
    requestedAt,
    expiresAt: requestedAt + OTP_TTL_MS,
    createdAt: nowISO(),
  };
  saveJSON(AUTH_OTP_KEY, payload);
  return { code, sessionId, requestedAt, expiresAt: payload.expiresAt };
}

export function verifyOtp({ email, code, purpose, sessionId }) {
  const otp = getOtpRecord();
  if (!otp) return { ok: false, message: "Kod bulunamadı. Tekrar gönderin." };
  if (normalizeEmail(email) !== normalizeEmail(otp.email)) {
    return { ok: false, message: "Kod e-posta ile eslesmiyor." };
  }
  if (purpose && otp.purpose !== purpose) {
    return { ok: false, message: "Kod amacı geçersiz." };
  }
  if (sessionId && String(otp.sessionId || "") !== String(sessionId || "")) {
    return { ok: false, message: "Doğrulama oturumu geçersiz." };
  }
  if (isExpired(otp.expiresAt)) {
    clearOtpAndPending();
    return { ok: false, message: "Kodun suresi doldu, tekrar gönderin." };
  }
  if (String(code || "").trim() !== String(otp.code)) {
    return { ok: false, message: "Kod hatalı." };
  }
  return { ok: true, otp };
}

export function registerStart({ name, email, password }) {
  const normalizedEmail = normalizeEmail(email);
  const fullName = String(name || "").trim();
  const plainPassword = String(password || "");
  if (!normalizedEmail || !fullName || plainPassword.length < 6) {
    return { ok: false, message: "Ad, e-posta ve en az 6 karakter Şifre gerekli." };
  }

  const users = getUsers();
  if (users.some((user) => user.email === normalizedEmail)) {
    return { ok: false, message: "Bu email zaten kayıtli." };
  }

  const otp = createOtp({ email: normalizedEmail, purpose: "register" });
  const pendingUser = {
    name: fullName,
    email: normalizedEmail,
    passwordHash: hashPassword(normalizedEmail, plainPassword),
    createdAt: nowISO(),
    otpSessionId: otp.sessionId,
    otpRequestedAt: otp.requestedAt,
  };

  saveJSON(AUTH_PENDING_USER_KEY, pendingUser);
  removeKey(AUTH_PENDING_LOGIN_KEY);
  return { ok: true, code: otp.code };
}

export function registerComplete({ email, code }) {
  const normalizedEmail = normalizeEmail(email);
  const pendingUser = loadJSON(AUTH_PENDING_USER_KEY, null);
  if (!pendingUser || normalizeEmail(pendingUser.email) !== normalizedEmail) {
    return { ok: false, message: "Kayıt oturumu bulunamadı. Yeniden deneyin." };
  }

  const verified = verifyOtp({
    email: normalizedEmail,
    code,
    purpose: "register",
    sessionId: pendingUser.otpSessionId,
  });
  if (!verified.ok) return verified;

  const users = getUsers();
  if (users.some((user) => user.email === normalizedEmail)) {
    clearOtpAndPending();
    return { ok: false, message: "Bu email zaten kayıtli." };
  }

  const user = {
    id: `usr_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name: pendingUser.name,
    email: pendingUser.email,
    passwordHash: pendingUser.passwordHash,
    createdAt: pendingUser.createdAt,
  };

  users.push(user);
  saveUsers(users);
  saveJSON(AUTH_SESSION_KEY, {
    userId: user.id,
    email: user.email,
    createdAt: nowISO(),
  });

  clearOtpAndPending();
  return { ok: true, user };
}

export function loginStart({ email, password }) {
  const normalizedEmail = normalizeEmail(email);
  const plainPassword = String(password || "");
  if (!normalizedEmail || !plainPassword) {
    return { ok: false, message: "Email ve Şifre gerekli." };
  }

  const users = getUsers();
  const user = users.find((item) => item.email === normalizedEmail);
  if (!user) return { ok: false, message: "Kullanıcı bulunamadı." };

  const passwordHash = hashPassword(normalizedEmail, plainPassword);
  if (user.passwordHash !== passwordHash) {
    return { ok: false, message: "Şifre hatalı." };
  }

  const otp = createOtp({ email: normalizedEmail, purpose: "login" });
  saveJSON(AUTH_PENDING_LOGIN_KEY, {
    userId: user.id,
    email: user.email,
    otpSessionId: otp.sessionId,
    otpRequestedAt: otp.requestedAt,
  });
  removeKey(AUTH_PENDING_USER_KEY);
  return { ok: true, code: otp.code };
}

export function loginComplete({ email, code }) {
  const normalizedEmail = normalizeEmail(email);
  const pendingLogin = loadJSON(AUTH_PENDING_LOGIN_KEY, null);
  if (!pendingLogin || normalizeEmail(pendingLogin.email) !== normalizedEmail) {
    return { ok: false, message: "Giriş oturumu bulunamadı. Yeniden deneyin." };
  }

  const verified = verifyOtp({
    email: normalizedEmail,
    code,
    purpose: "login",
    sessionId: pendingLogin.otpSessionId,
  });
  if (!verified.ok) return verified;

  const users = getUsers();
  const user = users.find((item) => item.id === pendingLogin.userId);
  if (!user) {
    clearOtpAndPending();
    return { ok: false, message: "Kullanıcı bulunamadı." };
  }

  saveJSON(AUTH_SESSION_KEY, {
    userId: user.id,
    email: user.email,
    createdAt: nowISO(),
  });

  clearOtpAndPending();
  return { ok: true, user };
}

export function resendOtp() {
  const pending = sanitizePending();
  if (!pending) return { ok: false, message: "Bekleyen doğrulama yok." };

  const otp = createOtp({ email: pending.email, purpose: pending.type });
  if (pending.type === "register") {
    const pendingUser = loadJSON(AUTH_PENDING_USER_KEY, null);
    if (pendingUser) {
      saveJSON(AUTH_PENDING_USER_KEY, {
        ...pendingUser,
        otpSessionId: otp.sessionId,
        otpRequestedAt: otp.requestedAt,
      });
    }
  } else {
    const pendingLogin = loadJSON(AUTH_PENDING_LOGIN_KEY, null);
    if (pendingLogin) {
      saveJSON(AUTH_PENDING_LOGIN_KEY, {
        ...pendingLogin,
        otpSessionId: otp.sessionId,
        otpRequestedAt: otp.requestedAt,
      });
    }
  }

  return { ok: true, code: otp.code };
}

export function clearPendingAuth() {
  clearOtpAndPending();
}

export function logout() {
  clearCurrentUser();
  clearOtpAndPending();
}

export function updateCurrentUserProfile({ name, email }) {
  const session = getSession();
  if (!session?.userId) return { ok: false, message: "Aktif oturum yok." };
  const users = getUsers();
  const currentIndex = users.findIndex((item) => item.id === session.userId);
  if (currentIndex < 0) return { ok: false, message: "Kullanıcı bulunamadı." };

  const normalizedEmail = normalizeEmail(email || users[currentIndex].email);
  const normalizedName = String(name || users[currentIndex].name || "").trim();
  if (!normalizedName || !normalizedEmail) {
    return { ok: false, message: "Ad ve e-posta gerekli." };
  }

  const emailInUse = users.some(
    (item, index) => index !== currentIndex && item.email === normalizedEmail,
  );
  if (emailInUse) return { ok: false, message: "Bu email kullanımda." };

  const updatedUser = {
    ...users[currentIndex],
    name: normalizedName,
    email: normalizedEmail,
  };
  users[currentIndex] = updatedUser;
  saveUsers(users);

  saveJSON(AUTH_SESSION_KEY, {
    ...session,
    email: normalizedEmail,
  });

  return { ok: true, user: updatedUser };
}
