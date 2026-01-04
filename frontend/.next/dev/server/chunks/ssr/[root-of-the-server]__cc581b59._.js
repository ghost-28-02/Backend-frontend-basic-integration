module.exports = [
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/favicon.ico.mjs { IMAGE => \"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/favicon.ico.mjs { IMAGE => \"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/layout.js [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/layout.js [app-rsc] (ecmascript)"));
}),
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
;
;
;
function Home() {
    const [empData, setEmpData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])();
    const getAllData = async ()=>{
        try {
            const getPeoples = await fetch(`${process.env.REACCT_APP_BASE_URL}/getallUsers`, {
                method: "Get",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const res = await getPeoples.json();
            setEmpData(res);
        } catch (error) {
            console.log(error);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        getAllData();
    }, []);
    console.log(empData);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen text-white pt-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-10/12 mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-start mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl font-bold mb-2",
                                    children: "Employees"
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-400",
                                    children: "This is a list of all employees. You can add new employees, edit or delete existing ones."
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/register",
                            className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition cursor-pointer inline-block",
                            children: "Add Employee"
                        }, void 0, false, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-lg border border-gray-700 overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "bg-gray-800 border-b border-gray-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-3 text-gray-300 font-semibold",
                                            children: "Employee"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 50,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-3 text-gray-300 font-semibold",
                                            children: "Title"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 51,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-3 text-gray-300 font-semibold",
                                            children: "Role"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 52,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 49,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                lineNumber: 48,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {}, void 0, false, {
                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
}),
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cc581b59._.js.map