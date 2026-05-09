# State Management Benchmark Project

A comprehensive benchmarking project comparing three popular React state management approaches:

- React Context API
- Zustand
- Redux Toolkit

This project analyzes:

- Performance
- Re-render behavior
- Bundle size
- Boilerplate complexity
- Developer experience
- Scalability

---

# Project Structure

```text
state-management-benchmark/
│
├── context-version/
├── zustand-version/
├── redux-version/
├── profiling/
├── bundle-analysis/
├── Dockerfile
├── docker-compose.yml
├── RESULTS.md
└── .env.example
Implementations
1. Context API

Includes:

Naive single-provider implementation
Optimized split-context implementation

Demonstrates:

Cascading re-renders
Context splitting optimization
2. Zustand

Uses:

Single Zustand store
Selector-based subscriptions

Demonstrates:

Minimal boilerplate
Optimized rendering
Lightweight state management
3. Redux Toolkit

Uses:

configureStore
createSlice
useSelector
useDispatch

Demonstrates:

Enterprise-grade scalability
Predictable state updates
Advanced debugging support
Features
Shopping cart system
User state management
Theme switching
Render counters
React Profiler benchmarking
Bundle size analysis
Dockerized production deployment
Benchmarking Metrics

The following metrics were compared:

Re-render performance
Bundle size
Boilerplate complexity
DevTools support
Scalability
Developer experience

Detailed analysis is available in:

RESULTS.md
Render Counter Support

The following components display render counts during development:

Header
ProductListPage
ProductCard
CartSidebar
CartItem

Each component includes:

data-testid="render-count"
React Profiler Screenshots

Profiler artifacts are stored in:

profiling/

Files:

context-optimized-profile.png
zustand-profile.png
redux-toolkit-profile.png
Bundle Analysis

Bundle screenshots are stored in:

bundle-analysis/

Files:

zustand-bundle.png
redux-toolkit-bundle.png
Installation
Clone Repository
git clone https://github.com/subhani12389/state-management.git
Run Context Version
cd context-version
npm install
npm run dev
Run Zustand Version
cd zustand-version
npm install
npm run dev
Run Redux Toolkit Version
cd redux-version
npm install
npm run dev
Docker Setup
Build and Run
docker-compose up --build

Application runs at:

http://localhost:8080
Technologies Used
React
Vite
React Context API
Zustand
Redux Toolkit
React Redux
React DevTools
Docker
Nginx
Key Learnings
Preventing unnecessary re-renders
Selector-based state subscriptions
State architecture decisions
React performance profiling
Bundle optimization
Production containerization
Decision Guide
Choose Context API When
Application is small
Few global states exist
Minimal dependencies are preferred
Choose Zustand When
Performance matters
Boilerplate should stay minimal
Fast development is important
Choose Redux Toolkit When
Large teams collaborate
Enterprise scalability is required
Advanced debugging is important
Final Conclusion
Context API is suitable for small applications.
Zustand offers the best simplicity-to-performance ratio.
Redux Toolkit is ideal for large-scale enterprise applications.
Author

Mahaboob Subhani Shaik

GitHub:
https://github.com/subhani12389
