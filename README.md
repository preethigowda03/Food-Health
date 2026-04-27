# 🥗 AharAI: AI Food & Health Decision Assistant

**A Highly Innovative, AI-Powered Nutritional Guide for the Modern Indian Student**

*Pitch for Hackathon Judges: AharAI moves beyond traditional, passive calorie tracking apps. It is an **Active Decision Engine**. Instead of telling you what you ate after the fact, AharAI intelligently guides your decisions *before* you eat, contextualizing its advice based on your budget, time of day, and specific Indian food preferences (like canteen meals and street food).*

---

## 🌟 Unique Features Explanation (Pitch for Judges)

1. **Active AI Decision Engine ("Eat or Pass")**
   - **The Problem:** Calorie trackers are passive. You eat, you log, you feel guilty.
   - **The Solution:** Tell AharAI what you're about to eat (or snap a photo). The AI responds with an immediate decision: *"Good choice"*, *"Avoid now"*, or *"Swap it for X"*. 
   - *Example:* It knows eating heavy carbs right before bed is bad, and will actively suggest lighter alternatives.

2. **Predictive Health Analytics**
   - **The Problem:** Users don't understand how today's food affects tomorrow's body.
   - **The Solution:** AharAI uses your historical data to predict near-future trends. It provides actionable foresight like: *"At your current rate of sugar intake, you'll feel sluggish tomorrow morning."* or *"You are on track to lower your weight by 2kg this month."*

3. **Budget-Aware Indian Food Intelligence**
   - **The Problem:** Most AI models default to western diets (Avocado toast, Quinoa).
   - **The Solution:** AharAI is built for India. It understands "Mess Food", "Maggi", "Dosa", and "Pani Puri". More importantly, it factors in a student budget.
   - *Example:* "Instead of ordering Biryani for ₹300, get a ₹50 Egg Bhurji and Roti from the canteen. You'll save ₹250 and 400 calories."

4. **AI Health Coach Chatbot**
   - **The Problem:** Nutritionists are expensive.
   - **The Solution:** A conversational interface acting as a 24/7 personal coach. 
   - *Example Prompt:* "I'm hungry, have ₹100, and it's 2 AM. What should I eat?" 

5. **Smart Meal Suggestions & Gamification**
   - **The Problem:** Eating healthy is boring and hard to sustain.
   - **The Solution:** Gamify the experience. Users earn "Swaasthya Score" points for healthy choices and maintaining streaks. Bad choices reduce the score, but doing a workout can earn them back.

---

## 🏗️ App Architecture

A full-stack, scalable architecture designed for real-time responsiveness and seamless user experience.

- **Frontend:** React (Vite) + Tailwind CSS + Framer Motion
  - *Why:* Vite ensures blazing fast development. Tailwind allows for rapid, custom styling. Framer Motion provides the fluid, premium animations necessary to WOW the user.
- **Backend:** Node.js + Express.js
  - *Why:* Highly scalable and shares the JavaScript ecosystem with the frontend.
- **Database:** MongoDB (via Mongoose)
  - *Why:* Flexible schema design perfect for evolving user profiles, diverse food logs, and health score tracking.
- **AI Integration:** Google Gemini Pro API (or OpenAI GPT-4)
  - *Why:* Powers the core Decision Engine, Predictive Analytics, and Conversational Chatbot.
- **State Management:** Zustand
  - *Why:* Lightweight and significantly less boilerplate than Redux.

---

## 📁 Code Structure

```text
AharAI/
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI (e.g., GlassCard, NeonButton, ChatBubble)
│   │   ├── pages/       # Dashboard, Chatbot, FoodEntry, Profile
│   │   ├── services/    # API calls to the Node.js backend
│   │   ├── store/       # Zustand global state (user profile, scores)
│   │   ├── assets/      # Images, icons, fonts
│   │   └── utils/       # Helpers, formatting, date/time logic
│   ├── package.json
│   └── tailwind.config.js
└── backend/
    ├── src/
    │   ├── controllers/ # Route logic (e.g., calculateScore, generateAdvice)
    │   ├── models/      # Mongoose schemas (User, MealLog, HealthScore)
    │   ├── routes/      # Express API endpoints (/api/users, /api/ai)
    │   ├── services/    # AI wrapper (constructs prompts for Gemini/OpenAI)
    │   └── middlewares/ # Auth, error handling
    ├── server.js        # Entry point
    └── package.json
```

---

## 🎨 UI Ideas & Design Aesthetics

The goal is to create a dynamic, premium interface that feels like the future of health tracking. If it looks like a standard spreadsheet tracker, we fail.

1. **Aesthetic & Theme:** 
   - **Style:** Glassmorphism and Neumorphism.
   - **Color Palette:** Deep space/dark mode by default to save battery and look sleek.
   - **Accents:** Vibrant neon accents to guide attention. Neon Green for "Good Choices/Streaks", Warning Orange/Red for "Avoid/Alerts".

2. **The Dashboard:**
   - **Swaasthya Score Ring:** A glowing, animated SVG ring in the center of the screen displaying the user's current health score. It pulses gently.
   - **Action Center:** Floating, highly visible action buttons for "What should I eat?" (Voice/Text input) and "Log Meal".
   - **Trend Sparklines:** Small, elegant line charts showing energy levels and calorie intake trends over the week.

3. **AI Chat Interface:**
   - **Floating Companion:** A subtle, animated AI avatar or icon that acts as the nutritionist.
   - **Interactive Cards:** Instead of just text, when the AI suggests a meal swap, it sends a swipeable, interactive card (e.g., "Swap Biryani for Egg Bhurji" with a 1-click "Accept" button).
   - **Typing Indicators:** Smooth, natural typing animations for the AI responses.

4. **Micro-Animations:**
   - Use Framer Motion for page transitions (e.g., pages sliding in smoothly).
   - When a user logs a healthy meal or hits a streak, trigger a subtle, satisfying particle effect (confetti or a glowing aura). Hover effects on buttons should feel responsive and "alive".
