# 📖 Google Cloud Setup Guide (Updated for 2nd Gen)

Google Cloud recently updated its interface and launched **Cloud Functions (2nd Gen)**. Follow these updated steps to deploy your snippet sharer successfully.

---

## Step 1: Create a Cloud Storage Bucket (Storage)

1.  Open the **GCP Console** and search for **"Cloud Storage"**.
2.  Click **Create**.
3.  **Name your bucket**: `cloud-snippet-storage-yourname` (must be unique).
4.  **Location type**: Choose **Region** (Select one close to you, e.g., `us-central1`).
5.  **Storage class**: Standard.
6.  **Public access**: 
    *   **Uncheck** "Enforce public access prevention on this bucket".
    *   Choose **Uniform** for Access control.
7.  Click **Create**.

### Making snippets public (Crucial)
1.  In the bucket details, click the **Permissions** tab.
2.  Click **Grant Access**.
3.  **New principals**: Type `allUsers`.
4.  **Select a role**: `Cloud Storage` > **Storage Object Viewer**.
5.  Click **Save** and confirm "Allow Public Access".

---

## Step 2: Create a 2nd Gen Cloud Function (Logic)

1.  Search for **"Cloud Functions"** in the console.
2.  Click **Create Function**.
3.  **Environment**: Select **2nd gen** (This is the latest).
4.  **Function name**: `cloud-snippet-saver`.
5.  **Region**: Choose the same region as your bucket (e.g., `us-central1`).
6.  **Trigger**:
    *   Trigger type: **HTTPS**.
    *   Authentication: Check **Allow unauthenticated invocations**.
7.  Click **Next** to go to the code editor.

### Add the Code
1.  **Runtime**: Node.js 20 (or latest).
2.  **Entry point**: Change this to `saveSnippet`.
3.  **Source code**: In `index.js`, paste the code from [gcp-backend/index.js](file:///c:/Users/kumar/Desktop/CloudSnippet/gcp-backend/index.js).
4.  In `package.json`, paste the dependencies from [gcp-backend/package.json](file:///c:/Users/kumar/Desktop/CloudSnippet/gcp-backend/package.json).

### Set Environment Variables
1.  Click **Runtime, build, connections and security settings** (bottom of the page).
2.  Under the **Runtime** tab, find **Runtime environment variables**.
3.  Add Variable: 
    *   Name: `BUCKET_NAME` 
    *   Value: `your-bucket-name-from-step-1`
4.  Click **Deploy**.

---

## Step 3: Connect & Test

1.  Once deployment finishes, click on your function name.
2.  Go to the **Trigger** tab.
3.  Copy the **URL** (it will look like `https://cloud-snippet-saver-xxx.a.run.app`).
4.  Open [frontend/app.js](file:///c:/Users/kumar/Desktop/CloudSnippet/frontend/app.js).
5.  Paste this URL into the `API_URL` variable at the top.
6.  Open `frontend/index.html` and try sharing your first snippet!

---

## 🧹 Cleanup (To avoid costs)

1.  **Delete the Function**: Go to Cloud Functions and delete `cloud-snippet-saver`.
2.  **Delete the Bucket**: Go to Cloud Storage, empty the bucket, and then delete it.

---

## 💡 Troubleshooting
*   **403 Forbidden Error**: Ensure you selected "Allow unauthenticated invocations" in Step 2.
*   **Bucket Permission Error**: Make sure you added `allUsers` as `Storage Object Viewer` on the bucket, not just the file.
*   **Deployment fails**: Check the "Logs" tab in the Cloud Functions console to see the specific error.
