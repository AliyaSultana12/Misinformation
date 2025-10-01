// Simple Express server for local development and testing
const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Serve static files
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// API Routes for demo
// In-memory upload store (demo only)
const uploads = new Map();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

// Upload endpoint: accepts single file under field name "file"
app.post('/api/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No file uploaded' });
        }
        const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        uploads.set(id, {
            buffer: req.file.buffer, // demo only; in prod push to Cloud Storage
            originalname: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
            uploadedAt: new Date().toISOString()
        });
        res.json({ success: true, fileId: id, name: req.file.originalname, size: req.file.size, mimetype: req.file.mimetype });
    } catch (e) {
        res.status(500).json({ success: false, error: 'Upload failed' });
    }
});

app.post('/api/analyze', (req, res) => {
    const { content, type, fileId } = req.body;
    
    // Simulate API delay
    setTimeout(() => {
        // Mock response based on content type
        const mockResponse = {
            text: {
                risk: 'high',
                score: 85,
                evidence: [
                    { type: 'refuting', text: 'No scientific evidence found', source: 'Research Database' },
                    { type: 'refuting', text: 'Similar claims debunked', source: 'Fact-checkers' }
                ],
                explanation: 'This content shows characteristics of misinformation.',
                learningTip: 'Always verify claims with reliable sources.'
            },
            image: {
                risk: 'medium',
                score: 65,
                evidence: [
                    { type: 'refuting', text: 'Image metadata mismatch', source: 'EXIF Analysis' },
                    { type: 'supporting', text: 'No manipulation detected', source: 'Forensic Analysis' }
                ],
                explanation: 'Image appears authentic but may be used out of context.',
                learningTip: 'Use reverse image search to verify context.'
            },
            audio: {
                risk: 'low',
                score: 25,
                evidence: [
                    { type: 'supporting', text: 'Natural speech patterns', source: 'Voice Analysis' },
                    { type: 'supporting', text: 'Consistent audio quality', source: 'Audio Forensics' }
                ],
                explanation: 'Audio appears to be authentic.',
                learningTip: 'Listen for unnatural pauses or robotic speech.'
            },
            file: {
                risk: 'medium',
                score: 55,
                evidence: [
                    { type: 'supporting', text: 'File type recognized and parsed', source: 'File Sniffer' },
                    { type: 'refuting', text: 'Some metadata missing or inconsistent', source: 'Metadata Inspector' },
                    { type: 'supporting', text: 'No known malware or tampering signatures', source: 'Integrity Check' }
                ],
                explanation: `Analyzed uploaded file${content?.name ? `: ${content.name}` : ''}${fileId ? ` (id: ${fileId})` : ''}. Basic checks completed. For deep analysis, we extract text and run fact-check pipelines.`,
                learningTip: 'Always verify the original source of documents and scan short links before opening attachments.'
            }
        };

        res.json({
            success: true,
            data: mockResponse[type] || mockResponse.text,
            timestamp: new Date().toISOString()
        });
    }, 2000);
});

// Lesson API
app.get('/api/lessons/:lessonId', (req, res) => {
    const lessons = {
        'reverse-image': {
            title: 'Reverse Image Search',
            content: 'Learn to find original image sources...',
            quiz: {
                question: 'What should you look for?',
                options: ['Recent uploads', 'Original source', 'Popular posts', 'Similar images'],
                correct: 1
            }
        }
    };

    const lesson = lessons[req.params.lessonId];
    if (lesson) {
        res.json({ success: true, data: lesson });
    } else {
        res.status(404).json({ success: false, error: 'Lesson not found' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Satyarathi server running at http://localhost:${PORT}`);
    console.log(`📱 Open your browser to start testing the platform`);
    console.log(`🔧 API endpoints available at /api/*`);
});

module.exports = app;
