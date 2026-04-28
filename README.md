# ⚡ CloudSnippet — Simple Google Cloud Serverless Sharer

A project to learn **Google Cloud Serverless** by building a text-sharing tool.

## 🎯 What this project does
1. User pastes text into the web UI.
2. Google Cloud Function receives the text.
3. Google Cloud Storage (GCS) stores the text as a `.txt` file.
4. The user gets a shareable link to that file.

## 🛠️ Google Cloud Services Used
*   **Google Cloud Storage (GCS)**: Hosts the frontend and stores the text snippets.
*   **Google Cloud Functions**: The "brain" that saves text to GCS.

## 📁 Folder Structure
```
CloudSnippet/
├── frontend/          # The Website (HTML, CSS, JS)
├── gcp-backend/       # Google Cloud Backend (index.js)
├── README.md          # This file
└── SETUP_GUIDE.md     # Step-by-step instructions
```

## 🚀 How to start
1. Open `frontend/index.html` in your browser to see the design.
2. Follow the [SETUP_GUIDE.md](SETUP_GUIDE.md) to make it live on Google Cloud.
