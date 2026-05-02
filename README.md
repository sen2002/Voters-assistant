# ECI Voters' Services Portal Assistant 🇮🇳

![Project Banner](/public/images/relevant_democracy_bg_1777758395568.png)

A modern, highly interactive, and premium educational portal designed to help Indian citizens navigate the official **Election Commission of India (ECI)** services. Built with a focus on accessibility, modern design (Glassmorphism), and AI integration.

**🚀 Live Demo:** [https://voters-assistant-640736423756.us-central1.run.app](https://voters-assistant-640736423756.us-central1.run.app)

---

## 🌟 Key Features

*   **Interactive Eligibility Wizard:** A sleek, step-by-step tool that instantly determines voter eligibility and directs users to the appropriate registration form (Form 6).
*   **Voice AI "Quick Solution" Bot:** A built-in chatbot featuring a simulated Voice-to-Text interface and a dynamic knowledge base of ECI FAQs.
*   **Premium 3D Educational Assets:** High-fidelity 3D isometric flashcards teaching key electoral concepts (EVM, VVPAT, EPIC, NOTA, Model Code of Conduct).
*   **Cinematic UI/UX:** A stunning Sapphire Blue and Champagne Gold color palette utilizing heavy frosted-glass effects (backdrop-filter) overlaying a cinematic background of the Indian Parliament.

---

## 🏗️ Architecture & Flow

The application is a purely front-end React Single Page Application (SPA) containerized via Docker and served through an Nginx web server, making it incredibly fast and scalable.

```mermaid
graph TD
    %% User Flow
    User((User)) --> |Accesses Portal| UI[React UI / Vite]
    
    %% UI Components
    subgraph Frontend Components
        UI --> EC[Eligibility Checker]
        UI --> FC[Premium 3D Flashcards]
        UI --> PT[Process Timeline]
        UI --> CB[AI Chatbot]
    end
    
    %% Bot Logic
    CB --> |Voice/Text Input| BotEngine{FAQ Matching Engine}
    BotEngine --> |Response| CB
    
    %% Deployment Infrastructure
    subgraph Deployment Infrastructure [Google Cloud Run]
        Nginx[Nginx Web Server] --> |Serves Static Build| UI
        Docker[Docker Container] -. Wraps .-> Nginx
    end
    
    %% External Links
    EC -. If Eligible .-> ECI[Official ECI Portal]
```

---

## 🛠️ Tech Stack

*   **Framework:** React 18 + Vite
*   **Styling:** Custom CSS3 with modern CSS variables, Flexbox/Grid, and Glassmorphism effects (No external component libraries).
*   **Assets:** Custom generated 3D Isometric WebP/PNGs.
*   **Containerization:** Docker + Nginx (Alpine).
*   **Hosting:** Google Cloud Run.

---

## 💻 Local Development

To run this project locally on your machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/sen2002/Voters-assistant.git
   cd Voters-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   *The application will typically start at `http://localhost:5173/`.*

---

## ☁️ Deployment

This project is configured for serverless deployment on Google Cloud Run.

**Build and Run via Docker locally:**
```bash
docker build -t voters-assistant .
docker run -p 8080:8080 voters-assistant
```

**Deploy to Google Cloud Run:**
```bash
gcloud run deploy voters-assistant --source . --region us-central1 --allow-unauthenticated
```
