module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Register
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function Register() {
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        email: '',
        title: '',
        department: '',
        role: ''
    });
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const handleChange = (e)=>{
        const { name, value } = e.target;
        setFormData((prev)=>({
                ...prev,
                [name]: value
            }));
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const response = await fetch(`${("TURBOPACK compile-time value", "http://localhost:4000/api/v1")}/createEmployee`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            console.log(response);
            if (!response.ok) {
                throw Error('Failed to create employee');
            }
            const result = await response.json();
            console.log('Employee created:', result);
            // Reset form
            setFormData({
                name: '',
                email: '',
                title: '',
                department: '',
                role: ''
            });
            // Redirect to home page
            window.location.href = '/';
        } catch (err) {
            setError(err.message || 'An error occurred');
            console.error('Error:', err);
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen text-white flex",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:flex w-1/2 bg-cover bg-center relative items-end justify-start p-12",
                style: {
                    backgroundImage: 'url(/register.jpg)',
                    backgroundPosition: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-black/40"
                    }, void 0, false, {
                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-4xl font-bold leading-tight max-w-lg",
                            children: "Empower your business with our employee creation!"
                        }, void 0, false, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full lg:w-1/2 flex items-center justify-center p-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-md",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl font-bold mb-2",
                            children: "Create a Employee"
                        }, void 0, false, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "text-blue-500 hover:text-blue-400 text-sm mb-8 inline-flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "←"
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this),
                                " Back to all Employee List"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: handleSubmit,
                            className: "space-y-6",
                            children: [
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-3 bg-red-900 border border-red-700 rounded-lg text-red-100 text-sm",
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium mb-2",
                                            children: "Employee Name"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "name",
                                            placeholder: "Enter You Full Name",
                                            value: formData.name,
                                            onChange: handleChange,
                                            className: "w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 104,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium mb-2",
                                            children: "Employee Email Id"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "email",
                                            name: "email",
                                            placeholder: "Enter Your Email",
                                            value: formData.email,
                                            onChange: handleChange,
                                            className: "w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 117,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 115,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium mb-2",
                                            children: "Employee Title"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 129,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "title",
                                            placeholder: "Enter Your Employee Title",
                                            value: formData.title,
                                            onChange: handleChange,
                                            className: "w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 130,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium mb-2",
                                            children: "Employee Department"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "department",
                                            placeholder: "Enter Your Employee Department",
                                            value: formData.department,
                                            onChange: handleChange,
                                            className: "w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium mb-2",
                                            children: "Employee Role"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 155,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            name: "role",
                                            placeholder: "Enter Your Employee Role",
                                            value: formData.role,
                                            onChange: handleChange,
                                            className: "w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 156,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    disabled: isLoading,
                                    className: "w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 mt-8 cursor-pointer",
                                    children: [
                                        isLoading ? 'Creating...' : 'Create Employee',
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Developer$2f$coding$2f$Web_Dev$2e$nosync$2f$Backend__Development__$2b$__Express__$2d$__I$2f$code$2f$Project$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                            lineNumber: 172,
                                            columnNumber: 63
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                    lineNumber: 86,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
                lineNumber: 85,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Developer/coding/Web_Dev.nosync/Backend Development + Express - I/code/Project/frontend/src/app/register/page.js",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__676f453e._.js.map