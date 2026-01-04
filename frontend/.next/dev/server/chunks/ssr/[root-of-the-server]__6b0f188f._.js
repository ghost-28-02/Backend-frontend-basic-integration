module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function Home() {
    const [empData, setEmpData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const getAllData = async ()=>{
        try {
            setIsLoading(true);
            const getPeoples = await fetch(`${("TURBOPACK compile-time value", "http://localhost:4000/api/v1")}/employees`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (!getPeoples.ok) {
                throw new Error("Failed to fetch employees");
            }
            const res = await getPeoples.json();
            setEmpData(Array.isArray(res) ? res : res.data || []);
        } catch (error) {
            console.log(error);
            setEmpData([]);
        } finally{
            setIsLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        getAllData();
    }, []);
    const getInitials = (name)=>{
        return name.split(" ").map((n)=>n[0]).join("").toUpperCase().slice(0, 2);
    };
    const getAvatarColor = (name)=>{
        const colors = [
            "bg-pink-500",
            "bg-blue-500",
            "bg-purple-500",
            "bg-green-500",
            "bg-red-500"
        ];
        const index = name.charCodeAt(0) % colors.length;
        return colors[index];
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen text-white pt-6 bg-gray-900",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-10/12 mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-start mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl font-bold mb-2",
                                    children: "Employees"
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-400",
                                    children: "This is a list of all employees. You can add new employees, edit or delete existing ones."
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/register",
                            className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition cursor-pointer inline-block",
                            children: "Add Employee"
                        }, void 0, false, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                    lineNumber: 65,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-lg border border-gray-700 overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "bg-gray-800 border-b border-gray-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-4 text-gray-300 font-semibold",
                                            children: "Employee"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 85,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-4 text-gray-300 font-semibold",
                                            children: "Title"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 88,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-left px-6 py-4 text-gray-300 font-semibold",
                                            children: "Role"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                            lineNumber: 91,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: "3",
                                        className: "px-6 py-8 text-center text-gray-400",
                                        children: "Loading employees..."
                                    }, void 0, false, {
                                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 98,
                                    columnNumber: 17
                                }, this) : empData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: "3",
                                        className: "px-6 py-8 text-center text-gray-400",
                                        children: "No employees found"
                                    }, void 0, false, {
                                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                        lineNumber: 105,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                    lineNumber: 104,
                                    columnNumber: 17
                                }, this) : empData.map((emp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-b border-gray-700 hover:bg-gray-800 transition cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "px-6 py-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `w-10 h-10 rounded-full ${getAvatarColor(emp.name)} flex items-center justify-center font-bold text-white text-sm`,
                                                            children: getInitials(emp.name)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                            lineNumber: 117,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-medium text-white",
                                                                    children: emp.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                                    lineNumber: 125,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm text-gray-400",
                                                                    children: emp.email
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                                    lineNumber: 126,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                            lineNumber: 124,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                    lineNumber: 116,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                lineNumber: 115,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "px-6 py-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-white",
                                                            children: emp.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                            lineNumber: 132,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-400",
                                                            children: emp.department
                                                        }, void 0, false, {
                                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                            lineNumber: 133,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                    lineNumber: 131,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                lineNumber: 130,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "px-6 py-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-300 uppercase text-sm font-medium",
                                                    children: emp.role
                                                }, void 0, false, {
                                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                    lineNumber: 137,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                                lineNumber: 136,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, emp._id || emp.id, true, {
                                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                        lineNumber: 111,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
                    lineNumber: 81,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
            lineNumber: 64,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/page.js",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__6b0f188f._.js.map