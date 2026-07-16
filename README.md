# SHENova ONE - Premium Women's AI Operating System

SHENova ONE is a premium, startup-grade AI platform and "AI Operating System" dedicated to empowering women in every stage of life. Instead of addressing a single silo, it acts as a persistent AI companion helping users **Learn, Earn, Grow, Stay Safe, Build Networks, and Lead**.

---

## 🌟 Technology Architecture Stack

1. **Frontend**: Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion, Recharts.
2. **Backend REST API**: Spring Boot, Java 17, Spring Security (JWT), WebSockets.
3. **AI/ML Analysis Engine**: Python 3.10, FastAPI, LangChain, OpenAI.
4. **Data Infrastructure**: PostgreSQL, Redis, Elasticsearch, Docker Compose containerization.

---

## ⚙️ Quick Start Installation

To run the application, ensure you have **Node.js (v18+)** and **Java 17** installed.

### 1. Dual Mode Operation (Demo Mode vs Live Server Mode)
The Next.js frontend is equipped with a **Dual-Mode Switch** in the top navigation header:
* **Demo Mode (Default: ON)**: Persists application state in `localStorage` and performs high-fidelity local AI diagnostics. This enables you to present the entire platform immediately without setting up PostgreSQL, Redis, Spring Boot, or Python.
* **Live Server Mode**: Connects directly to the Spring Boot backend (`http://localhost:8081`) and FastAPI AI engine (`http://localhost:8000`) for actual database and model execution.

---

### 2. Standalone Frontend Setup (Demo Mode)

```bash
cd shenova-one/frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. Toggle "Demo Mode" on the top right navigation bar to test local operations.

---

### 3. Live Service Backend Setups

#### Launch Python AI Core:
```bash
cd shenova-one/backend-ai
# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
python main.py
```
*API running on: http://localhost:8000*

#### Launch Spring Boot Engine:
1. Ensure a local PostgreSQL database named `shenova_one` is running (details in `application.properties`).
2. Run maven package:
```bash
cd shenova-one/backend-spring
mvn clean spring-boot:run
```
*API running on: http://localhost:8081*

---

### 4. Docker Compose Orchestration (Unified Launch)

To compile and launch all services (PostgreSQL, Redis, Spring, FastAPI, Next.js) in containerized environments:

```bash
cd shenova-one
docker-compose up --build
```

---

## 🧪 Verification & Testing

Verify correctness across all stacks using standard testing commands:

* **Frontend Unit Tests**:
  ```bash
  cd shenova-one/frontend
  npm run test
  ```
* **Spring Boot Unit Tests**:
  ```bash
  cd shenova-one/backend-spring
  mvn test
  ```
* **Python FastAPI Tests**:
  ```bash
  cd shenova-one/backend-ai
  pytest
  ```
