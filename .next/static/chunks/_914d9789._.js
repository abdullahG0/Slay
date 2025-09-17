(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/assets.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// assets.ts
__turbopack_context__.s([
    "cards",
    ()=>cards,
    "dashboardCards",
    ()=>dashboardCards,
    "default",
    ()=>__TURBOPACK__default__export__,
    "faqData",
    ()=>faqData,
    "plans",
    ()=>plans,
    "testimonials",
    ()=>testimonials,
    "users",
    ()=>users,
    "videos",
    ()=>videos
]);
const assets = {
    whiteLogo: "/WhiteLogo.svg",
    circle: "/circle.png",
    halfCircle: "/halfCircle.png",
    moodBoard: "/moodBoard.svg",
    elem: "/elem.png",
    email: "/email.png",
    arrowRight: "/arrowRight.svg",
    dashElem: "/dashElem.svg",
    groupElem: "/groupElem.svg",
    paint: "/paint.svg",
    book: "/book.svg",
    researchers: "/researchers.svg",
    team: "/team.svg",
    creators: "/creators.svg",
    dashboard: "/dashboard.svg",
    halfStar: "/halfStar.svg",
    linkedin: "/linkedin.png",
    logo: "/logo.svg",
    noteBook: "/noteBook.svg",
    chatbot: "/chatbot.svg",
    slayCanvas: "/Slay Canvas.png",
    star: "/star.svg",
    twitter: "/twitter.png",
    user1: "/user1.png",
    user2: "/user2.png",
    user3: "/user3.png",
    user4: "/user4.png",
    play: "/play.svg",
    tick: "/tick.svg",
    eye: "/eye.svg",
    arrowUp: "/arrowUp.svg",
    msg: "/msg.svg",
    testimonialIcons: "/testimonialIcons.png",
    mindMapping: "/mindMapping.svg",
    AI: "/AI.svg",
    users: "/users.svg",
    google: "/google.svg",
    inputEye: "/inputEye.svg",
    lock: "/lock.png",
    arrowleft: "/arrowleft.svg",
    reviewElem: "/review-elem.svg",
    Sec5Img: "/section5Img.svg",
    planTick: "/planTick.svg",
    bluePlanTick: "bluePlanTick.svg"
};
const users = [
    {
        id: 1,
        src: "/user1.png"
    },
    {
        id: 2,
        src: "/user2.png"
    },
    {
        id: 3,
        src: "/user3.png"
    },
    {
        id: 4,
        src: "/user4.png"
    }
];
const cards = [
    {
        id: 1,
        img: "/arrowUp.svg",
        heading: "Collect Everything in One Place",
        para: "Upload images, documents, voice notes, and links into one organized board — no more switching between tools."
    },
    {
        id: 2,
        img: "/msg.svg",
        heading: " AI That Thinks With You",
        para: "Summarize files, brainstorm ideas, and get instant, contextual answers with built-in AI."
    },
    {
        id: 3,
        img: "/dashElem.svg",
        heading: "Visual Organization",
        para: "Create moodboards, build mind maps, and group resources for a clean, creative workflow."
    },
    {
        id: 4,
        img: "/groupElem.svg",
        heading: "Collaborate in Real Time",
        para: "Share boards, edit together, and keep your team aligned anytime, anywhere."
    }
];
const dashboardCards = [
    {
        id: 1,
        img: assets.moodBoard,
        heading: "Moodboard View",
        para: "Visual organization at its finest"
    },
    {
        id: 2,
        img: assets.chatbot,
        heading: "AI Chat Interface",
        para: "Intelligent conversations about your content"
    },
    {
        id: 3,
        img: assets.mindMapping,
        heading: "Mind Mapping",
        para: "Connect ideas and see the bigger picture"
    }
];
const videos = [
    {
        src: "/video1.mp4",
        name: "Julia Martin",
        title: "Content Creator"
    },
    {
        src: "/video2.mp4",
        name: "Peter Son",
        title: "Content Creator"
    },
    {
        src: "/video3.mp4",
        name: "Alex Costa",
        title: "Content Creator"
    },
    {
        src: "/video4.mp4",
        name: "Sam Parker",
        title: "Founder, CEO"
    }
];
const testimonials = [
    {
        id: 1,
        name: "Ava Thompson",
        img: "/client1.png",
        review: "This product has simplified my workflow. I finish tasks faster and finally have time to focus on more important things."
    },
    {
        id: 2,
        name: "Liam Patel",
        img: "/client2.png",
        review: "I didn’t expect it to be this good. The speed and accuracy really surprised me, and I use it every single day now."
    },
    {
        id: 3,
        name: "Emily Carter",
        img: "/client3.png",
        review: "The design is clean and easy to use. Even without much tech knowledge, I had no trouble getting started quickly."
    },
    {
        id: 4,
        name: "James Rodriguez",
        img: "/client4.jpg",
        review: "Running my business is easier with this tool. It saves time, reduces stress, and even my team enjoys working with it."
    },
    {
        id: 5,
        name: "Sophia Patel",
        img: "/client5.jpg",
        review: "Customer support is excellent. Every time I reached out with questions, they responded quickly and solved my issues."
    },
    {
        id: 6,
        name: "David Kim",
        img: "/client6.jpg",
        review: "I rely on this daily for my projects. It boosts productivity and makes complex work feel a lot more manageable."
    },
    {
        id: 7,
        name: "Olivia Brown",
        img: "/client7.jpg",
        review: "The results are consistently great. It feels like having an assistant who never gets tired and always delivers quality."
    },
    {
        id: 8,
        name: "Daniel Wilson",
        img: "/client8.jpg",
        review: "I’ve tested other tools before, but nothing matches this. It’s reliable, efficient, and keeps improving over time."
    },
    {
        id: 9,
        name: "Ava Martinez",
        img: "/client9.jpg",
        review: "It blended perfectly into my existing workflow. I didn’t need to change much, and that made adopting it really smooth."
    },
    {
        id: 10,
        name: "Liam Patel",
        img: "/client2.png",
        review: "It exceeded my expectations. Flexible, simple, and perfect for my needs. I can’t imagine going back to old methods."
    }
];
const plans = [
    {
        id: 1,
        name: "Starter",
        description: "Individuals just getting started",
        monthlyPrice: "Free",
        annualPrice: "Free",
        features: [
            "1 Board",
            "Up to 10 uploads (images, docs, or links)",
            "Basic AI Chat (limited queries)",
            "Visual moodboards",
            "Community support"
        ],
        buttonText: "Try for Free"
    },
    {
        id: 2,
        name: "Pro",
        description: "Freelancers & small teams.",
        monthlyPrice: "$19 /per month",
        annualPrice: "$190 /per year",
        features: [
            "All starter features +",
            "Unlimited Boards",
            "Unlimited uploads (images, docs, links, videos)",
            "Advanced AI Chat (summaries, Q&A)",
            "Mind maps & visual organization",
            "Real-time collaboration"
        ],
        buttonText: "Select Plan",
        popular: true
    },
    {
        id: 3,
        name: "Team",
        description: "Teams & agencies.",
        monthlyPrice: "$49 /per month",
        annualPrice: "$490 /per year",
        features: [
            "Everything in Pro +",
            "Up to 10 team members",
            "Shared workspaces",
            "Role-based permissions",
            "Premium support (chat + email)",
            "Custom integration support",
            "Early access to new features"
        ],
        buttonText: "Select Plan"
    }
];
const faqData = [
    {
        question: "What is SlayCanvas and who is it for?",
        answer: "SlayCanvas is an AI-powered creative workspace that combines moodboards, research notebooks, and AI chat into one platform. It’s designed for creators, researchers, and teams who want to collect resources, brainstorm ideas, and organize everything visually in one place."
    },
    {
        question: "Do I need design experience to use SlayCanvas?",
        answer: "No, you don’t need design experience. SlayCanvas is designed to be simple and intuitive so anyone can use it to organize ideas visually."
    },
    {
        question: "Can I collaborate with my team on SlayCanvas?",
        answer: "Yes, SlayCanvas supports collaboration so you and your team can work together in one shared workspace."
    }
];
const __TURBOPACK__default__export__ = assets;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/ui/Input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/assets.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const Input = (param)=>{
    let { formData, setFormData } = param;
    _s();
    const [showPassword, setShowPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs mb-1.5",
                        children: "Email"
                    }, void 0, false, {
                        fileName: "[project]/app/ui/Input.tsx",
                        lineNumber: 28,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "w-full outline-[#005EA0] py-2 px-3 rounded-lg bg-[#f5f5f5] border-1 border-gray-300",
                        type: "email",
                        value: formData.email,
                        onChange: (e)=>setFormData({
                                ...formData,
                                email: e.target.value
                            }),
                        placeholder: "alma.lawson@example.com"
                    }, void 0, false, {
                        fileName: "[project]/app/ui/Input.tsx",
                        lineNumber: 29,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/ui/Input.tsx",
                lineNumber: 27,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs mb-1.5",
                        children: "Password"
                    }, void 0, false, {
                        fileName: "[project]/app/ui/Input.tsx",
                        lineNumber: 39,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "w-full outline-[#005EA0] py-2 px-3 rounded-lg bg-[#f5f5f5] border-1 border-gray-300",
                        type: showPassword ? 'text' : 'password',
                        value: formData.password,
                        onChange: (e)=>setFormData({
                                ...formData,
                                password: e.target.value
                            }),
                        placeholder: "Enter your password"
                    }, void 0, false, {
                        fileName: "[project]/app/ui/Input.tsx",
                        lineNumber: 40,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        onClick: ()=>setShowPassword(!showPassword),
                        className: "absolute right-3 top-8 text-sm text-black",
                        alt: "",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].inputEye,
                        width: 20,
                        height: 20
                    }, void 0, false, {
                        fileName: "[project]/app/ui/Input.tsx",
                        lineNumber: 47,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/ui/Input.tsx",
                lineNumber: 38,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(Input, "daguiRHWMFkqPgCh/ppD7CF5VuQ=");
_c = Input;
const __TURBOPACK__default__export__ = Input;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/Headings/FormHeading.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const FormHeading = (param)=>{
    let { text, text2 } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "font-bold text-2xl",
                children: text
            }, void 0, false, {
                fileName: "[project]/app/Headings/FormHeading.tsx",
                lineNumber: 11,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#666666] text-sm",
                children: text2
            }, void 0, false, {
                fileName: "[project]/app/Headings/FormHeading.tsx",
                lineNumber: 12,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/Headings/FormHeading.tsx",
        lineNumber: 10,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = FormHeading;
const __TURBOPACK__default__export__ = FormHeading;
var _c;
__turbopack_context__.k.register(_c, "FormHeading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/ui/GoogleBtn.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/assets.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
;
;
;
const GoogleBtn = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "border border-gray-300 py-2.5 flex justify-center items-center gap-2 rounded-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$assets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].google,
                width: 25,
                height: 25,
                alt: "google"
            }, void 0, false, {
                fileName: "[project]/app/ui/GoogleBtn.tsx",
                lineNumber: 8,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Continue with Google"
            }, void 0, false, {
                fileName: "[project]/app/ui/GoogleBtn.tsx",
                lineNumber: 9,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/ui/GoogleBtn.tsx",
        lineNumber: 7,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = GoogleBtn;
const __TURBOPACK__default__export__ = GoogleBtn;
var _c;
__turbopack_context__.k.register(_c, "GoogleBtn");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_BASE",
    ()=>API_BASE,
    "getJSON",
    ()=>getJSON,
    "postJSON",
    ()=>postJSON
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const API_BASE = ("TURBOPACK compile-time value", "http://34.67.47.217:8000");
async function postJSON(path, body, init) {
    var _this;
    const res = await fetch("".concat(API_BASE).concat(path), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(init === null || init === void 0 ? void 0 : init.headers) || {}
        },
        credentials: "include",
        body: JSON.stringify(body),
        ...init
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(((_this = data) === null || _this === void 0 ? void 0 : _this.message) || "HTTP ".concat(res.status));
    return data;
}
async function getJSON(path, init) {
    var _this;
    const res = await fetch("".concat(API_BASE).concat(path), {
        method: "GET",
        credentials: "include",
        ...init
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(((_this = data) === null || _this === void 0 ? void 0 : _this.message) || "HTTP ".concat(res.status));
    return data;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/auth/Signup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/ui/Input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Headings$2f$FormHeading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/Headings/FormHeading.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ui$2f$GoogleBtn$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/ui/GoogleBtn.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const Signup = (param)=>{
    let { setCurrentView, formData, setFormData } = param;
    _s();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errMsg, setErrMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [okMsg, setOkMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const submitHandler = async (e)=>{
        e.preventDefault();
        setErrMsg(null);
        setOkMsg(null);
        setLoading(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["postJSON"])("/api/auth/register", {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password
            });
            setOkMsg("Account created! Please log in.");
            setFormData({
                email: "",
                password: "",
                firstName: "",
                lastName: "",
                otp: [
                    "",
                    "",
                    "",
                    "",
                    "",
                    ""
                ],
                newPassword: "",
                confirmPassword: ""
            });
            setCurrentView("login");
        } catch (err) {
            setErrMsg(err.message || "Signup failed");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex m-auto items-center justify-center bg-white md:w-150 md:h-130 py-8 rounded-2xl",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-[400px] px-5 md:px-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Headings$2f$FormHeading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    text: "Create account",
                    text2: "Enter your credentials to create your account"
                }, void 0, false, {
                    fileName: "[project]/app/auth/Signup.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: submitHandler,
                    className: "flex flex-col gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-1.5 max-w-[400px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs",
                                            children: "First name"
                                        }, void 0, false, {
                                            fileName: "[project]/app/auth/Signup.tsx",
                                            lineNumber: 70,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "w-full rounded-lg bg-[#f5f5f5] px-3 py-2 border border-gray-200",
                                            type: "text",
                                            placeholder: "Your first name",
                                            value: formData.firstName,
                                            onChange: (e)=>setFormData({
                                                    ...formData,
                                                    firstName: e.target.value
                                                }),
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/app/auth/Signup.tsx",
                                            lineNumber: 71,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs",
                                            children: "Last name"
                                        }, void 0, false, {
                                            fileName: "[project]/app/auth/Signup.tsx",
                                            lineNumber: 81,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "w-full rounded-lg bg-[#f5f5f5] px-3 py-2 border border-gray-200",
                                            type: "text",
                                            placeholder: "Your last name",
                                            value: formData.lastName,
                                            onChange: (e)=>setFormData({
                                                    ...formData,
                                                    lastName: e.target.value
                                                }),
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/app/auth/Signup.tsx",
                                            lineNumber: 82,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            formData: formData,
                            setFormData: setFormData
                        }, void 0, false, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        errMsg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-red-600",
                            children: errMsg
                        }, void 0, false, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 95,
                            columnNumber: 22
                        }, ("TURBOPACK compile-time value", void 0)),
                        okMsg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-green-600",
                            children: okMsg
                        }, void 0, false, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 96,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            className: "rounded-lg bg-blue-600 text-white py-2 disabled:opacity-60",
                            disabled: loading,
                            children: loading ? "Creating..." : "Sign up"
                        }, void 0, false, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                    className: "flex-grow border-gray-400"
                                }, void 0, false, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600",
                                    children: "or"
                                }, void 0, false, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 104,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                    className: "flex-grow border-gray-400"
                                }, void 0, false, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$ui$2f$GoogleBtn$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-center text-sm",
                            children: [
                                "Already have an account?",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    onClick: ()=>setCurrentView("login"),
                                    className: "font-semibold text-[#1279ff] cursor-pointer",
                                    children: "Log In"
                                }, void 0, false, {
                                    fileName: "[project]/app/auth/Signup.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/auth/Signup.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/auth/Signup.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/auth/Signup.tsx",
            lineNumber: 64,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/auth/Signup.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Signup, "IOh+K1tgFKBns/A4CVfFPTNNUuc=");
_c = Signup;
const __TURBOPACK__default__export__ = Signup;
var _c;
__turbopack_context__.k.register(_c, "Signup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/auth-pages/signup/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SignupPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$auth$2f$Signup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/auth/Signup.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const initialForm = {
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    otp: [
        "",
        "",
        "",
        "",
        "",
        ""
    ],
    newPassword: "",
    confirmPassword: ""
};
function SignupPage() {
    _s();
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialForm);
    const setCurrentView = (_)=>{};
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-dvh grid place-items-center bg-gray-50 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$auth$2f$Signup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            setCurrentView: setCurrentView,
            formData: formData,
            setFormData: setFormData
        }, void 0, false, {
            fileName: "[project]/app/auth-pages/signup/page.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/auth-pages/signup/page.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(SignupPage, "i/ZwkCwl6noZcjSzNO2eD9OZoDs=");
_c = SignupPage;
var _c;
__turbopack_context__.k.register(_c, "SignupPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_914d9789._.js.map