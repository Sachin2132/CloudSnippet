// CONFIGURATION
const API_URL = 'YOUR_GCP_FUNCTION_URL'; // e.g., https://us-central1-your-project.cloudfunctions.net/cloud-snippet-saver

// DOM ELEMENTS
const snippetInput = document.getElementById('snippetInput');
const shareButton = document.getElementById('shareButton');
const resultSection = document.getElementById('resultSection');
const shareLinkInput = document.getElementById('shareLink');
const copyButton = document.getElementById('copyButton');
const toast = document.getElementById('toast');

// SHARE ACTION
shareButton.addEventListener('click', async () => {
    const text = snippetInput.value.trim();
    
    if (!text) {
        alert("Please paste some text first!");
        return;
    }

    shareButton.disabled = true;
    shareButton.innerHTML = '<span class="btn-icon">⏳</span> Saving...';

    try {
        // If API is not set up, show mock result for local preview
        if (API_URL === 'YOUR_GCP_FUNCTION_URL') {
            await new Promise(r => setTimeout(r, 1000));
            showResult(`https://storage.googleapis.com/your-bucket/snippets/${Date.now()}.txt`, true);
        } else {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: text })
            });

            if (!response.ok) throw new Error('Failed to save snippet');

            const data = await response.json();
            showResult(data.url);
        }
    } catch (error) {
        console.error(error);
        alert("Error saving snippet. Check console.");
    } finally {
        shareButton.disabled = false;
        shareButton.innerHTML = '<span class="btn-icon">🔗</span> Generate Share Link';
    }
});

function showResult(url, isMock = false) {
    resultSection.classList.remove('hidden');
    shareLinkInput.value = url;
    resultSection.scrollIntoView({ behavior: 'smooth' });
    
    if (isMock) {
        console.log("MOCK MODE: In real deployment, this URL will be live.");
    }
}

// COPY ACTION
copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(shareLinkInput.value).then(() => {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }).catch(() => {
        // Fallback for older browsers
        shareLinkInput.select();
        document.execCommand('copy');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    });
});
