const { Storage } = require('@google-cloud/storage');
const crypto = require('crypto');

const storage = new Storage();
const BUCKET_NAME = process.env.BUCKET_NAME;

/**
 * Cloud Function to save text snippets to Google Cloud Storage.
 * Trigger: HTTP
 */
exports.saveSnippet = async (req, res) => {
    // CORS Headers
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(204).send('');
        return;
    }

    try {
        const content = req.body.content;

        if (!content) {
            res.status(400).send({ error: 'Content is empty' });
            return;
        }

        // Generate a random unique ID
        const snippetId = crypto.randomBytes(4).toString('hex');
        const fileName = `snippets/${snippetId}.txt`;

        // Save to GCS
        const bucket = storage.bucket(BUCKET_NAME);
        const file = bucket.file(fileName);

        await file.save(content, {
            contentType: 'text/plain',
            resumable: false
        });

        // Construct the GCS Public URL
        // Format: https://storage.googleapis.com/BUCKET_NAME/snippets/ID.txt
        const url = `https://storage.googleapis.com/${BUCKET_NAME}/${fileName}`;

        res.status(200).send({
            message: 'Snippet saved to GCP!',
            url: url
        });

    } catch (err) {
        console.error('Error saving snippet:', err);
        res.status(500).send({ error: 'Internal Server Error' });
    }
};
