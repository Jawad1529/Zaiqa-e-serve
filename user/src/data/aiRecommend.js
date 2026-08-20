import { menu } from './menu.js'

// Lightweight mock "AI" recommender. Parses the user's free-text goal,
// detects intent, filters/scores the menu, and returns picks + a reply.
// (Frontend-only — swap this for a real API/LLM call later.)

const GOALS = [
    {
        id: 'weight-loss',
        keywords: ['diet', 'lose weight', 'weight loss', 'lean', 'cut', 'low cal', 'light', 'slim', 'fat loss'],
        title: 'Light & low-calorie picks',
        reply:
            "Since you're watching calories today, I've picked lighter, lower-calorie options that still keep you full.",
        score: (m) => -m.calories + (m.veg ? 60 : 0) + m.protein * 2,
        tag: 'Low calorie',
    },
    {
        id: 'muscle',
        keywords: ['muscle', 'protein', 'gym', 'workout', 'bulk', 'strength', 'gains', 'post workout', 'lift'],
        title: 'High-protein picks',
        reply:
            "Building muscle? Here are the highest-protein meals on the menu to fuel your gains.",
        score: (m) => m.protein * 10 - m.calories * 0.05,
        tag: 'High protein',
    },
    {
        id: 'energy',
        keywords: ['energy', 'exam', 'study', 'focus', 'long day', 'tired', 'busy', 'class', 'quick', 'fast'],
        title: 'Energy-boosting picks',
        reply:
            "For a long, focused day, these balanced, carb-friendly options will keep your energy steady.",
        score: (m) => m.carbs * 3 + m.protein * 2 - m.fat,
        tag: 'Energy boost',
    },
    {
        id: 'veg',
        keywords: ['veg', 'vegetarian', 'plant', 'no meat', 'meatless', 'vegan'],
        title: 'Vegetarian picks',
        reply: "Here are the best vegetarian options we're serving today.",
        score: (m) => (m.veg ? 100 : -100) + m.rating * 10,
        tag: 'Vegetarian',
    },
    {
        id: 'budget',
        keywords: ['cheap', 'budget', 'affordable', 'save', 'low price', 'broke', 'inexpensive'],
        title: 'Budget-friendly picks',
        reply: "Watching your spending? These tasty options are easy on the wallet.",
        score: (m) => -m.price + m.rating * 20,
        tag: 'Budget',
    },
    {
        id: 'treat',
        keywords: ['treat', 'sweet', 'dessert', 'cheat', 'craving', 'sugar', 'celebrate', 'happy'],
        title: 'Treat-yourself picks',
        reply: "Time for a treat! Here are some crowd-favorite indulgent options.",
        score: (m) => (m.category === 'Desserts' ? 100 : 0) + m.rating * 15,
        tag: 'Indulgent',
    },
]

const DEFAULT_GOAL = {
    id: 'balanced',
    title: 'Balanced picks for you',
    reply:
        "Here's a well-rounded mix of our top-rated dishes to suit your day.",
    score: (m) => m.rating * 20 + m.protein - m.calories * 0.02,
    tag: 'Top rated',
}

// Detect goal from free text
function detectGoal(text) {
    const t = text.toLowerCase()
    for (const goal of GOALS) {
        if (goal.keywords.some((k) => t.includes(k))) return goal
    }
    return DEFAULT_GOAL
}

// Simulated async recommendation call
export function getAiRecommendations(goalText) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const goal = detectGoal(goalText || '')
            const ranked = [...menu]
                .sort((a, b) => goal.score(b) - goal.score(a))
                .slice(0, 4)

            // Build a short "why this pick" note per item
            const items = ranked.map((m) => ({
                ...m,
                aiReason: buildReason(goal.id, m),
            }))

            resolve({
                goalTitle: goal.title,
                reply: goal.reply,
                tag: goal.tag,
                items,
            })
        }, 1100)
    })
}

function buildReason(goalId, m) {
    switch (goalId) {
        case 'weight-loss':
            return `${m.calories} kcal · light & filling`
        case 'muscle':
            return `${m.protein}g protein per serving`
        case 'energy':
            return `${m.carbs}g carbs for steady energy`
        case 'veg':
            return m.veg ? 'Vegetarian friendly' : 'Popular choice'
        case 'budget':
            return `Only Rs ${m.price} · great value`
        case 'treat':
            return m.category === 'Desserts' ? 'Sweet & satisfying' : 'A tasty favorite'
        default:
            return `${m.rating}★ · balanced choice`
    }
}

// Quick-prompt chips shown under the input
export const goalSuggestions = [
    "I'm on a diet today, keep it light 🥗",
    'Post-workout, need high protein 💪',
    "Long study day, need energy ⚡",
    'Vegetarian options only 🌱',
    'On a budget, something cheap 💸',
    'Treat myself, something sweet 🍮',
]
