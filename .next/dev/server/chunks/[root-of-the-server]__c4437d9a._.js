module.exports = [
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/libs/constants/links.constant.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACCOUNT_LINK",
    ()=>ACCOUNT_LINK,
    "CATEGORIES_LINK",
    ()=>CATEGORIES_LINK,
    "CHAT_LINK",
    ()=>CHAT_LINK,
    "CREATE_LINK",
    ()=>CREATE_LINK,
    "DASHBOARD_LINK",
    ()=>DASHBOARD_LINK,
    "DEACTIVATE_LINK",
    ()=>DEACTIVATE_LINK,
    "FOLLOWERS_LINK",
    ()=>FOLLOWERS_LINK,
    "HOME",
    ()=>HOME,
    "KEYS_LINK",
    ()=>KEYS_LINK,
    "LOGIN_LINK",
    ()=>LOGIN_LINK,
    "PREMIUM_LINK",
    ()=>PREMIUM_LINK,
    "RECOVERY_LINK",
    ()=>RECOVERY_LINK,
    "SETTINGS_LINK",
    ()=>SETTINGS_LINK,
    "SPONSORS_LINK",
    ()=>SPONSORS_LINK,
    "STREAMS_LINK",
    ()=>STREAMS_LINK,
    "TELEGRAM_BOT",
    ()=>TELEGRAM_BOT,
    "TRANSACTIONS_LINK",
    ()=>TRANSACTIONS_LINK
]);
const HOME = '/';
const ACCOUNT_LINK = '/account';
const CATEGORIES_LINK = '/categories';
const STREAMS_LINK = '/streams';
const DASHBOARD_LINK = '/dashboard';
const CREATE_LINK = ACCOUNT_LINK + '/create';
const LOGIN_LINK = ACCOUNT_LINK + '/login';
const RECOVERY_LINK = ACCOUNT_LINK + '/recovery';
const DEACTIVATE_LINK = ACCOUNT_LINK + '/deactivate';
const SETTINGS_LINK = DASHBOARD_LINK + '/settings';
const KEYS_LINK = DASHBOARD_LINK + '/keys';
const CHAT_LINK = DASHBOARD_LINK + '/chat';
const FOLLOWERS_LINK = DASHBOARD_LINK + '/followers';
const SPONSORS_LINK = DASHBOARD_LINK + '/sponsors';
const PREMIUM_LINK = DASHBOARD_LINK + '/premium';
const TRANSACTIONS_LINK = DASHBOARD_LINK + '/transactions';
const TELEGRAM_BOT = 'https://t.me/teastreamcreese_bot?start=';
}),
"[project]/src/proxy.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "default",
    ()=>proxy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/libs/constants/links.constant.ts [middleware] (ecmascript)");
;
;
function proxy(request) {
    const { url, cookies, nextUrl } = request;
    const session = cookies.get('session')?.value;
    const isAuthRoute = nextUrl.pathname.startsWith(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["ACCOUNT_LINK"]);
    const isDeactivateRoute = nextUrl.pathname === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["DEACTIVATE_LINK"];
    const isDashboardRoute = nextUrl.pathname.startsWith(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["DASHBOARD_LINK"]);
    if (!session && isDashboardRoute) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["LOGIN_LINK"], url));
    }
    if (!session && isDeactivateRoute) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["LOGIN_LINK"], url));
    }
    if (session && isAuthRoute && !isDeactivateRoute) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$libs$2f$constants$2f$links$2e$constant$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["SETTINGS_LINK"], url));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        '/account/:path*',
        '/dashboard/:path*'
    ]
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c4437d9a._.js.map