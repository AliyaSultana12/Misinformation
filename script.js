// Satyarathi Interactive Website JavaScript

class SatyarathiApp {
    constructor() {
        this.currentTab = 'text';
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.currentLanguage = 'en';
        this.i18n = this.buildTranslations();
        
        this.initializeEventListeners();
        this.loadMockData();
        this.initDarkMode();
        this.setupAccordions();
        this.observeCounters();
        this.handleShortcuts();
        this.applyTranslations();
    }

    handleAnyFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        const info = document.createElement('div');
        info.innerHTML = `
            <div class="mt-4 p-4 border border-gray-200 rounded-lg">
                <div class="flex items-center justify-between">
                    <div class="text-sm text-gray-700 font-medium">${file.name}</div>
                    <div class="text-xs text-gray-500">${file.type || 'unknown'} • ${(file.size/1024).toFixed(1)} KB</div>
                </div>
            </div>
        `;
        const fileInput = document.getElementById('fileInput');
        const existing = fileInput.querySelector('.mt-4');
        if (existing) existing.remove();
        fileInput.appendChild(info);
        this.showNotification(this.t('msg_file_selected'), 'success');
    }

    initializeEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => this.switchTab(e.currentTarget.id.replace('Tab', '')));
        });

        // Analyze button
        const analyzeBtn = document.getElementById('analyzeBtn');
        analyzeBtn.addEventListener('click', (e) => { this.addRipple(e); this.analyzeContent(); });

        // File uploads
        document.getElementById('imageFile').addEventListener('change', (e) => this.handleImageUpload(e));
        document.getElementById('audioFile').addEventListener('change', (e) => this.handleAudioUpload(e));
        const anyFile = document.getElementById('anyFile');
        anyFile && anyFile.addEventListener('change', (e) => this.handleAnyFileUpload(e));

        // Drag-and-drop setup
        this.setupDragDrop('imageDrop', 'imageFile', (e)=>this.handleImageUpload(e));
        this.setupDragDrop('audioDrop', 'audioFile', (e)=>this.handleAudioUpload(e));
        this.setupDragDrop('fileDrop', 'anyFile', (e)=>this.handleAnyFileUpload(e));

        // Recording
        document.getElementById('recordBtn').addEventListener('click', () => this.toggleRecording());

        // Language selection
        document.getElementById('languageSelect').addEventListener('change', (e) => this.changeLanguage(e.target.value));

        // Dark mode toggle
        const darkBtn = document.getElementById('darkToggle');
        darkBtn && darkBtn.addEventListener('click', () => this.toggleDarkMode());

        // ELI5/Advanced view toggle
        const viewToggle = document.getElementById('viewToggle');
        viewToggle && viewToggle.addEventListener('change', (e) => this.toggleViewMode(e.target.checked));

        // Copy counter-message
        const copyBtn = document.getElementById('copyCounterBtn');
        copyBtn && copyBtn.addEventListener('click', (e) => { this.addRipple(e); this.copyCounterMessage(); });
        const resetCounterBtn = document.getElementById('resetCounterBtn');
        resetCounterBtn && resetCounterBtn.addEventListener('click', (e) => { this.addRipple(e); this.resetCounterMessage(); });
        const cmEl = document.getElementById('counterMessage');
        cmEl && cmEl.addEventListener('input', () => this.updateCounterChars());

        // Tone selector
        const toneSelect = document.getElementById('toneSelect');
        toneSelect && toneSelect.addEventListener('change', () => this.applyToneToCounter());

        // Challenge-the-model toggle
        const toggleChallenge = document.getElementById('toggleChallenge');
        const challengePanel = document.getElementById('challengePanel');
        if (toggleChallenge && challengePanel) {
            toggleChallenge.addEventListener('click', () => {
                challengePanel.classList.toggle('hidden');
            });
        }

        // Disagree feedback
        const disagreeBtn = document.getElementById('disagreeBtn');
        const disagreeNote = document.getElementById('disagreeNote');
        if (disagreeBtn && disagreeNote) {
            disagreeBtn.addEventListener('click', (e) => {
                this.addRipple(e);
                const note = (disagreeNote.value || '').trim();
                if (!note) {
                    this.showNotification(this.t('msg_note_required'), 'error');
                    return;
                }
                this.showNotification(this.t('msg_feedback_received'), 'success');
                disagreeNote.value = '';
            });
        }

        // Lesson cards
        document.querySelectorAll('.lesson-card').forEach(card => {
            card.classList.add('pressable', 'hover-glow');
            card.addEventListener('click', (e) => { this.addRipple(e); this.openLesson(card); });
        });

        // Modal controls
        document.getElementById('closeLessonModal').addEventListener('click', () => this.closeLessonModal());
        document.getElementById('startLessonBtn').addEventListener('click', () => this.startMicroLesson());
        document.getElementById('submitQuiz').addEventListener('click', () => this.submitQuiz());

        // Smooth scrolling for hero buttons
        const tryDemoBtn = document.getElementById('btnTryDemo');
        const learnMoreBtn = document.getElementById('btnLearnMore');
        tryDemoBtn && tryDemoBtn.addEventListener('click', () => {
            const sec = document.getElementById('demo');
            sec && sec.scrollIntoView({ behavior: 'smooth' });
        });
        learnMoreBtn && learnMoreBtn.addEventListener('click', () => {
            const sec = document.getElementById('features');
            sec && sec.scrollIntoView({ behavior: 'smooth' });
        });

        // Parallax bindings
        this.setupParallax();

        // Extension download buttons
        const chromeBtn = document.getElementById('btnChromeExt');
        const firefoxBtn = document.getElementById('btnFirefoxExt');
        const chromeUrl = (window.DEMO_CONFIG && window.DEMO_CONFIG.extension && window.DEMO_CONFIG.extension.store && window.DEMO_CONFIG.extension.store.chrome)
            || 'https://chromewebstore.google.com/detail/satyarathi/XXXXXXXXXXXXXXX';
        const firefoxUrl = (window.DEMO_CONFIG && window.DEMO_CONFIG.extension && window.DEMO_CONFIG.extension.store && window.DEMO_CONFIG.extension.store.firefox)
            || 'https://addons.mozilla.org/en-US/firefox/addon/satyarathi/';
        chromeBtn && chromeBtn.addEventListener('click', () => {
            window.open(chromeUrl, '_blank', 'noopener');
        });
        firefoxBtn && firefoxBtn.addEventListener('click', () => {
            window.open(firefoxUrl, '_blank', 'noopener');
        });

        // Nav scrolled visual depth
        const nav = document.getElementById('mainNav');
        const setNavStyle = () => {
            if (!nav) return;
            const y = window.scrollY || window.pageYOffset;
            if (y > 6) nav.classList.add('nav-scrolled');
            else nav.classList.remove('nav-scrolled');
        };
        setNavStyle();
        window.addEventListener('scroll', setNavStyle, { passive: true });
    }

    updateConfidenceBands(conf) {
        if (!conf) return;
        const setBar = (idBar, idLabel, val) => {
            const bar = document.getElementById(idBar);
            const label = document.getElementById(idLabel);
            if (bar) bar.style.width = `${val}%`;
            if (label) label.textContent = `${val}%`;
        };
        setBar('confEvidenceBar', 'confEvidenceLabel', conf.evidence);
        setBar('confRetrievalBar', 'confRetrievalLabel', conf.retrieval);
        setBar('confModelBar', 'confModelLabel', conf.model);
    }

    loadMockData() {
        this.mockResults = {
            text: {
                risk: 'high',
                score: 85,
                evidence: [
                    { type: 'refuting', text: 'No primary scientific evidence found for this claim', source: 'PubMed Search' },
                    { type: 'refuting', text: 'Similar claims debunked by fact-checkers', source: 'AltNews, 2024' },
                    { type: 'supporting', text: 'Contains emotional language typical of misinformation', source: 'Pattern Analysis' }
                ],
                explanation: 'This content shows multiple red flags typical of health misinformation. The claim lacks credible scientific backing and uses emotional appeals to encourage sharing without verification.',
                learningTip: 'Always check for peer-reviewed sources when evaluating health claims. Look for emotional language that pressures you to share immediately.'
            },
            image: {
                risk: 'medium',
                score: 65,
                evidence: [
                    { type: 'refuting', text: 'Image metadata shows creation date mismatch', source: 'EXIF Analysis' },
                    { type: 'supporting', text: 'Reverse image search found similar images from 2019', source: 'Google Images' },
                    { type: 'refuting', text: 'No manipulation artifacts detected', source: 'Forensic Analysis' }
                ],
                explanation: 'The image appears to be authentic but may be used out of context. The metadata suggests it was taken in 2019, not recently as claimed.',
                learningTip: 'Use reverse image search to find the original context of images. Check metadata for creation dates and location information.'
            },
            audio: {
                risk: 'low',
                score: 25,
                evidence: [
                    { type: 'supporting', text: 'Audio quality consistent with original recording', source: 'Audio Analysis' },
                    { type: 'supporting', text: 'No deepfake artifacts detected', source: 'AI Detection' },
                    { type: 'supporting', text: 'Speaker verification matches known voice patterns', source: 'Voice Analysis' }
                ],
                explanation: 'The audio appears to be authentic with no signs of manipulation. Voice patterns match known recordings of the speaker.',
                learningTip: 'Listen for unnatural pauses, inconsistent background noise, or robotic speech patterns that might indicate AI-generated audio.'
            }
        };

        this.lessons = {
            'reverse-image': {
                title: 'How to Do Reverse Image Search',
                content: `
                    <div class="space-y-4">
                        <p>Reverse image search helps you find the original source and context of images:</p>
                        <ol class="list-decimal list-inside space-y-2">
                            <li>Right-click on the image and select "Search Google for image"</li>
                            <li>Or go to images.google.com and click the camera icon</li>
                            <li>Upload the image or paste the URL</li>
                            <li>Look for the earliest occurrence and reliable sources</li>
                        </ol>
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <p class="text-sm text-blue-800"><strong>Pro tip:</strong> Also try TinEye.com and Yandex Images for different results!</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: 'What should you look for when doing a reverse image search?',
                    options: [
                        'The most recent occurrence of the image',
                        'The earliest occurrence from a reliable source',
                        'The image with the most likes or shares',
                        'Any image that looks similar'
                    ],
                    correct: 1,
                    explanation: 'Always look for the earliest occurrence from a reliable source to understand the original context.'
                }
            },
            'misquoted-studies': {
                title: 'Spotting Misquoted Studies',
                content: `
                    <div class="space-y-4">
                        <p>Research is often misrepresented in misleading content:</p>
                        <ul class="list-disc list-inside space-y-2">
                            <li>Check if the study actually exists and is peer-reviewed</li>
                            <li>Look for the original paper, not just news reports</li>
                            <li>Verify the sample size and methodology</li>
                            <li>Check if conclusions match what's being claimed</li>
                        </ul>
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <p class="text-sm text-yellow-800"><strong>Warning signs:</strong> "Studies show..." without naming the study, or cherry-picking data points.</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: 'What\'s the best way to verify a scientific claim?',
                    options: [
                        'Check social media for similar posts',
                        'Look for the original peer-reviewed study',
                        'Ask friends and family what they think',
                        'Search for news articles about it'
                    ],
                    correct: 1,
                    explanation: 'Always try to find and read the original peer-reviewed study to verify scientific claims.'
                }
            },
            'emotional-manipulation': {
                title: 'Recognizing Emotional Manipulation',
                content: `
                    <div class="space-y-4">
                        <p>Misinformation often uses emotional triggers to bypass critical thinking:</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="bg-red-50 p-3 rounded">
                                <h4 class="font-semibold text-red-800">Fear Appeals</h4>
                                <p class="text-sm text-red-700">"This will destroy your health!"</p>
                            </div>
                            <div class="bg-blue-50 p-3 rounded">
                                <h4 class="font-semibold text-blue-800">Urgency</h4>
                                <p class="text-sm text-blue-700">"Share before it's deleted!"</p>
                            </div>
                            <div class="bg-green-50 p-3 rounded">
                                <h4 class="font-semibold text-green-800">False Authority</h4>
                                <p class="text-sm text-green-700">"Doctors don't want you to know..."</p>
                            </div>
                            <div class="bg-purple-50 p-3 rounded">
                                <h4 class="font-semibold text-purple-800">Tribal Identity</h4>
                                <p class="text-sm text-purple-700">"People like us believe..."</p>
                            </div>
                        </div>
                    </div>
                `,
                quiz: {
                    question: 'Which phrase is a common emotional manipulation tactic?',
                    options: [
                        '"According to recent research..."',
                        '"Share this before they delete it!"',
                        '"More information available at..."',
                        '"Published in a peer-reviewed journal..."'
                    ],
                    correct: 1,
                    explanation: 'Urgency phrases like "share before it\'s deleted" are designed to make you act without thinking critically.'
                }
            },
            'check-link-reliability': {
                title: 'Check Link Reliability',
                content: `
                    <div class="space-y-4">
                        <p>Not all links are equal. Evaluate domains and link shorteners:</p>
                        <ul class="list-disc list-inside space-y-2">
                            <li>Prefer official domains (.gov, .edu) and reputable news outlets</li>
                            <li>Expand shortened links with a preview service</li>
                            <li>Check domain age and WHOIS info for new/unknown sites</li>
                        </ul>
                        <div class="bg-amber-50 p-4 rounded-lg">
                            <p class="text-sm text-amber-800"><strong>Tip:</strong> Suspicious TLDs and recently registered domains are higher risk.</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: 'Which is generally more reliable?',
                    options: [
                        'A newly registered blog with no author info',
                        'A government health website (.gov) with citations',
                        'A viral social media post with many shares',
                        'A link shortener redirect'
                    ],
                    correct: 1,
                    explanation: 'Official domains with citations are generally more trustworthy than new or anonymous sources.'
                }
            },
            'deepfake-red-flags': {
                title: 'Deepfake Red Flags',
                content: `
                    <div class="space-y-4">
                        <p>Quick checks to spot synthetic media:</p>
                        <ul class="list-disc list-inside space-y-2">
                            <li>Unnatural blinking, lip-sync, or lighting</li>
                            <li>Inconsistent reflections and shadows</li>
                            <li>Metallic/robotic voice tone and timing</li>
                        </ul>
                        <div class="bg-rose-50 p-4 rounded-lg">
                            <p class="text-sm text-rose-800"><strong>Tip:</strong> Cross-check with trusted outlets and official channels.</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: 'Which sign may indicate a deepfake?',
                    options: [
                        'Natural eye movement and lighting',
                        'Perfectly synced lips under all lighting',
                        'Inconsistent lighting and odd blinking',
                        'Background noise consistent with scene'
                    ],
                    correct: 2,
                    explanation: 'Inconsistent lighting and unnatural blinking are common deepfake artifacts.'
                }
            }
        };

        // Mock confidence bands and counter messages
        this.mockConfidence = {
            text: { evidence: 72, retrieval: 65, model: 81 },
            image: { evidence: 64, retrieval: 78, model: 70 },
            audio: { evidence: 88, retrieval: 55, model: 60 },
            file: { evidence: 58, retrieval: 62, model: 54 }
        };

        this.mockCounterMessage = {
            text: "I checked reliable sources and couldn't find scientific evidence for this claim. Here's a fact-check summarizing why it's misleading.",
            image: "This photo seems out of context. Reverse image search shows it appeared earlier in a different situation.",
            audio: "This audio sounds authentic, but it's best to verify from the original source before sharing."
        };
    }

    switchTab(tabName) {
        // Update active tab button
        document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        document.getElementById(tabName + 'Tab').classList.add('active');

        // Show corresponding input panel
        document.querySelectorAll('.input-panel').forEach(panel => panel.classList.add('hidden'));
        document.getElementById(tabName + 'Input').classList.remove('hidden');

        this.currentTab = tabName;
    }

    async analyzeContent() {
        const resultsDiv = document.getElementById('results');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const analysisResults = document.getElementById('analysisResults');

        // Show results section with loading
        resultsDiv.classList.remove('hidden');
        loadingSpinner.classList.remove('hidden');
        analysisResults.classList.add('hidden');

        // Build payload
        let content = '';
        if (this.currentTab === 'text') {
            content = (document.getElementById('textContent')?.value || '').trim();
            if (!content) {
                this.showNotification(this.t('msg_enter_text'), 'error');
                loadingSpinner.classList.add('hidden');
                return;
            }
        } else if (this.currentTab === 'image') {
            content = 'image_upload';
        } else if (this.currentTab === 'audio') {
            content = 'audio_upload';
        } else if (this.currentTab === 'file') {
            const fileEl = document.getElementById('anyFile');
            const f = fileEl && fileEl.files && fileEl.files[0];
            if (!f) {
                this.showNotification(this.t('msg_choose_file'), 'error');
                loadingSpinner.classList.add('hidden');
                return;
            }
            // For demo, send light metadata; in production, use FormData upload endpoint
            content = {
                name: f.name,
                size: f.size,
                type: f.type
            };
        }

        // Upload selected file first (for image/audio/file)
        let uploadedFileId = null;
        if (this.currentTab !== 'text') {
            let inputEl = null;
            if (this.currentTab === 'image') inputEl = document.getElementById('imageFile');
            if (this.currentTab === 'audio') inputEl = document.getElementById('audioFile');
            if (this.currentTab === 'file') inputEl = document.getElementById('anyFile');
            const f = inputEl && inputEl.files && inputEl.files[0];
            if (f) {
                try {
                    const wrap = document.getElementById('uploadProgressWrap');
                    const bar = document.getElementById('uploadBar');
                    const pct = document.getElementById('uploadPct');
                    if (wrap) wrap.classList.remove('hidden');
                    const upJson = await this.uploadWithProgress(f, (p)=>{ if (bar) bar.style.width = p+'%'; if (pct) pct.textContent = p+'%'; });
                    if (!upJson.success || !upJson.fileId) throw new Error('Invalid upload response');
                    uploadedFileId = upJson.fileId;
                    // complete progress
                    if (bar) bar.style.width = '100%'; if (pct) pct.textContent = '100%';
                } catch (e) {
                    console.warn('Upload failed, proceeding without fileId:', e);
                }
            }
        }

        // Call backend with graceful fallback
        let data;
        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content, type: this.currentTab, lang: this.currentLanguage, fileId: uploadedFileId })
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            if (!json.success || !json.data) throw new Error('Invalid response');
            data = json.data;
        } catch (err) {
            console.warn('Analyze API error; falling back to mock:', err);
            data = this.mockResults[this.currentTab];
            this.showNotification(this.t('msg_offline_mock'), 'info');
        }

        // Hide loading and show results
        loadingSpinner.classList.add('hidden');
        analysisResults.classList.remove('hidden');

        // Use values with fallbacks
        const score = typeof data.score === 'number' ? data.score : (this.mockResults[this.currentTab]?.score || 0);
        const risk = data.risk || (score > 70 ? 'low' : score > 40 ? 'medium' : 'high');

        // Update risk/confidence/evidence
        this.updateRiskAssessment(risk, score);
        this.updateConfidenceBands(this.mockConfidence[this.currentTab]);
        this.updateEvidence(data.evidence || []);

        // Explanations
        const baseExplanation = data.explanation || '';
        const eli5 = baseExplanation;
        const advanced = `${baseExplanation}\n\nChain-of-thought (abridged):\n- Retrieval: matched against claim DB and web sources.\n- Evidence weighting: prioritized peer-reviewed and official sources.\n- Heuristics: detected emotional framing and lack of citations.`;
        const exp = document.getElementById('explanation');
        const expAdv = document.getElementById('explanationAdvanced');
        if (exp) exp.textContent = eli5;
        if (expAdv) expAdv.textContent = advanced;

        // Learning tip
        const tipEl = document.getElementById('learningTip');
        if (tipEl) tipEl.textContent = data.learningTip || this.mockResults[this.currentTab]?.learningTip || '';

        // Counter message template
        const cm = document.getElementById('counterMessage');
        if (cm) {
            cm.value = this.mockCounterMessage[this.currentTab] || '';
            this.applyToneToCounter();
            this.updateCounterChars();
        }

        // Social Engineering Detector
        const textForSE = (this.currentTab === 'text') ? (document.getElementById('textContent')?.value || '') : '';
        this.renderSocialEngineering(this.detectSocialEngineering(textForSE));

        // Challenge-the-model content (mock)
        this.populateChallenge({
            retrieval: [
                { title: 'AltNews: Debunk on vaccine infertility claim', url: 'https://altnews.in', confidence: 0.92 },
                { title: 'PubMed review (2019): no infertility link', url: 'https://pubmed.ncbi.nlm.nih.gov', confidence: 0.95 },
                { title: 'WHO factsheet on vaccines', url: 'https://who.int', confidence: 0.88 }
            ],
            reasoning: [
                'Claim lacks primary peer-reviewed support',
                'Language shows urgency/fear cues',
                'Contradicted by multiple reliable fact-checkers'
            ]
        });

        // Populate mock provenance timeline
        this.populateTimeline([
            { date: '2024-01-15', platform: 'Facebook', title: 'First appearance', thumb: 'https://via.placeholder.com/48x48.png?text=F' },
            { date: '2024-01-16', platform: 'WhatsApp', title: 'Forwarded widely', thumb: 'https://via.placeholder.com/48x48.png?text=W' },
            { date: '2024-01-17', platform: 'AltNews', title: 'Debunk published', thumb: 'https://via.placeholder.com/48x48.png?text=A' }
        ]);

        // Confetti if low risk
        if (risk === 'low') {
            this.launchConfetti();
        }

        // Hide upload progress when analysis visible
        const wrap = document.getElementById('uploadProgressWrap');
        if (wrap) setTimeout(()=>wrap.classList.add('hidden'), 600);

        // Scroll to results
        resultsDiv.scrollIntoView({ behavior: 'smooth' });
    }

    updateRiskAssessment(risk, score) {
        const riskBar = document.getElementById('riskBar');
        const riskLabel = document.getElementById('riskLabel');

        // Update progress bar
        riskBar.style.width = score + '%';
        // Pulse animation on update
        riskBar.classList.remove('pulse-once');
        // force reflow
        void riskBar.offsetWidth;
        riskBar.classList.add('pulse-once');
        
        // Update colors and labels
        riskBar.className = 'h-4 rounded-full transition-all duration-500 risk-' + risk;
        
        const labels = {
            low: 'LOW RISK',
            medium: 'MEDIUM RISK', 
            high: 'HIGH RISK'
        };
        
        riskLabel.textContent = labels[risk];
        riskLabel.className = 'font-semibold text-lg text-' + (risk === 'low' ? 'green' : risk === 'medium' ? 'yellow' : 'red') + '-600';
    }

    updateEvidence(evidence) {
        const evidenceList = document.getElementById('evidenceList');
        evidenceList.innerHTML = '';

        evidence.forEach(item => {
            const evidenceDiv = document.createElement('div');
            evidenceDiv.className = `evidence-item ${item.type}`;
            evidenceDiv.innerHTML = `
                <div class="flex items-start space-x-3">
                    <i class="fas fa-${item.type === 'supporting' ? 'check-circle text-green-600' : 'times-circle text-red-600'} mt-1"></i>
                    <div class="flex-1">
                        <p class="text-sm font-medium">${item.text}</p>
                        <p class="text-xs text-gray-500 mt-1">Source: ${item.source}</p>
                    </div>
                </div>
            `;
            evidenceList.appendChild(evidenceDiv);
        });
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                // Create preview
                const preview = document.createElement('div');
                preview.innerHTML = `
                    <div class="mt-4 p-4 border border-gray-200 rounded-lg">
                        <img src="${e.target.result}" alt="Uploaded image" class="max-w-full h-48 object-contain mx-auto rounded">
                        <p class="text-sm text-gray-600 mt-2 text-center">${file.name}</p>
                    </div>
                `;
                
                const imageInput = document.getElementById('imageInput');
                const existing = imageInput.querySelector('.mt-4');
                if (existing) existing.remove();
                imageInput.appendChild(preview);
            };
            reader.readAsDataURL(file);
            
            this.showNotification('Image uploaded successfully!', 'success');
        }
    }

    handleAudioUpload(event) {
        const file = event.target.files[0];
        if (file) {
            // Create audio preview
            const preview = document.createElement('div');
            preview.innerHTML = `
                <div class="mt-4 p-4 border border-gray-200 rounded-lg">
                    <audio controls class="w-full">
                        <source src="${URL.createObjectURL(file)}" type="${file.type}">
                        Your browser does not support the audio element.
                    </audio>
                    <p class="text-sm text-gray-600 mt-2 text-center">${file.name}</p>
                </div>
            `;
            
            const audioInput = document.getElementById('audioInput');
            const existing = audioInput.querySelector('.mt-4');
            if (existing) existing.remove();
            audioInput.appendChild(preview);
            
            this.showNotification('Audio uploaded successfully!', 'success');
        }
    }

    async toggleRecording() {
        const recordBtn = document.getElementById('recordBtn');
        const audioViz = document.getElementById('audioViz');
        
        if (!this.isRecording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                this.mediaRecorder = new MediaRecorder(stream);
                this.audioChunks = [];

                this.mediaRecorder.ondataavailable = (event) => {
                    this.audioChunks.push(event.data);
                };

                this.mediaRecorder.onstop = () => {
                    const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
                    const audioUrl = URL.createObjectURL(audioBlob);
                    
                    // Create audio preview
                    const preview = document.createElement('div');
                    preview.innerHTML = `
                        <div class="mt-4 p-4 border border-gray-200 rounded-lg">
                            <audio controls class="w-full">
                                <source src="${audioUrl}" type="audio/wav">
                            </audio>
                            <p class="text-sm text-gray-600 mt-2 text-center">Recorded Audio</p>
                        </div>
                    `;
                    
                    const audioInput = document.getElementById('audioInput');
                    const existing = audioInput.querySelector('.mt-4');
                    if (existing) existing.remove();
                    audioInput.appendChild(preview);
                };

                this.mediaRecorder.start();
                this.isRecording = true;
                recordBtn.innerHTML = '<i class="fas fa-stop mr-2"></i>Stop Recording';
                recordBtn.className = recordBtn.className.replace('bg-red-600', 'bg-gray-600').replace('hover:bg-red-700', 'hover:bg-gray-700');
                // animate visualizer
                if (audioViz) audioViz.style.opacity = '1';
                
                this.showNotification('Recording started...', 'info');
            } catch (error) {
                this.showNotification('Microphone access denied', 'error');
            }
        } else {
            this.mediaRecorder.stop();
            this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
            this.isRecording = false;
            recordBtn.innerHTML = '<i class="fas fa-record-vinyl mr-2"></i>Record';
            recordBtn.className = recordBtn.className.replace('bg-gray-600', 'bg-red-600').replace('hover:bg-gray-700', 'hover:bg-red-700');
            if (audioViz) audioViz.style.opacity = '0.5';
            
            this.showNotification('Recording stopped', 'success');
        }
    }

    changeLanguage(language) {
        this.currentLanguage = language;
        this.applyTranslations();
        this.showNotification(this.t('msg_lang_changed'), 'info');
    }

    // View mode toggle
    toggleViewMode(advancedOn) {
        const exp = document.getElementById('explanation');
        const expAdv = document.getElementById('explanationAdvanced');
        if (!exp || !expAdv) return;
        if (advancedOn) {
            exp.classList.add('hidden');
            expAdv.classList.remove('hidden');
        } else {
            exp.classList.remove('hidden');
            expAdv.classList.add('hidden');
        }
    }

    openLesson(card) {
        const lessonType = card.querySelector('h3').textContent.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        const lesson = this.lessons[lessonType] || this.lessons['reverse-image'];
        
        document.getElementById('lessonTitle').textContent = lesson.title;
        document.getElementById('lessonContent').innerHTML = lesson.content;
        document.getElementById('lessonModal').classList.remove('hidden');
        document.querySelector('#lessonModal .bg-white').classList.add('modal-enter');
    }

    closeLessonModal() {
        document.getElementById('lessonModal').classList.add('hidden');
        document.getElementById('lessonQuiz').classList.add('hidden');
    }

    startMicroLesson() {
        const lessonTitle = document.getElementById('lessonTitle').textContent;
        const lessonType = lessonTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        const lesson = this.lessons[lessonType] || this.lessons['reverse-image'];
        
        // Show quiz
        const quizDiv = document.getElementById('lessonQuiz');
        const questionDiv = document.getElementById('quizQuestion');
        const optionsDiv = document.getElementById('quizOptions');
        
        questionDiv.textContent = lesson.quiz.question;
        optionsDiv.innerHTML = '';
        
        lesson.quiz.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.innerHTML = `
                <label class="flex items-center space-x-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                    <input type="radio" name="quizOption" value="${index}" class="text-indigo-600">
                    <span>${option}</span>
                </label>
            `;
            optionsDiv.appendChild(optionDiv);
        });
        
        quizDiv.classList.remove('hidden');
        document.getElementById('startLessonBtn').style.display = 'none';
    }

    submitQuiz() {
        const selectedOption = document.querySelector('input[name="quizOption"]:checked');
        if (!selectedOption) {
            this.showNotification('Please select an answer', 'error');
            return;
        }

        const lessonTitle = document.getElementById('lessonTitle').textContent;
        const lessonType = lessonTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        const lesson = this.lessons[lessonType] || this.lessons['reverse-image'];
        
        const isCorrect = parseInt(selectedOption.value) === lesson.quiz.correct;
        
        // Show result
        const resultDiv = document.createElement('div');
        resultDiv.className = `mt-4 p-4 rounded-lg ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`;
        resultDiv.innerHTML = `
            <div class="flex items-center space-x-2 mb-2">
                <i class="fas fa-${isCorrect ? 'check-circle' : 'times-circle'}"></i>
                <span class="font-semibold">${isCorrect ? 'Correct!' : 'Incorrect'}</span>
            </div>
            <p class="text-sm">${lesson.quiz.explanation}</p>
        `;
        
        document.getElementById('lessonQuiz').appendChild(resultDiv);
        document.getElementById('submitQuiz').style.display = 'none';
        
        if (isCorrect) {
            this.launchConfetti();
            setTimeout(() => {
                this.showNotification('Lesson completed! 🎉', 'success');
                this.closeLessonModal();
            }, 1600);
        }
    }

    // ---- Upload helper with progress ----
    async uploadWithProgress(file, onProgress) {
        return new Promise((resolve, reject) => {
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', '/api/upload');
                xhr.responseType = 'json';

                xhr.upload.onprogress = (e) => {
                    if (e.lengthComputable && typeof onProgress === 'function') {
                        const pct = Math.min(100, Math.round((e.loaded / e.total) * 100));
                        onProgress(pct);
                    }
                };

                xhr.onload = () => {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        resolve(xhr.response || {});
                    } else {
                        reject(new Error(`Upload failed: ${xhr.status}`));
                    }
                };

                xhr.onerror = () => reject(new Error('Network error during upload'));

                const form = new FormData();
                form.append('file', file);
                xhr.send(form);
            } catch (err) {
                reject(err);
            }
        });
    }

    // ---- Drag & Drop helper ----
    setupDragDrop(dropId, inputId, handler) {
        const drop = document.getElementById(dropId);
        const input = document.getElementById(inputId);
        if (!drop || !input) return;

        const prevent = (e) => { e.preventDefault(); e.stopPropagation(); };
        ['dragenter','dragover','dragleave','drop'].forEach(evt => drop.addEventListener(evt, prevent));

        drop.addEventListener('dragenter', () => drop.classList.add('ring','ring-indigo-300'));
        drop.addEventListener('dragover', () => drop.classList.add('ring','ring-indigo-300'));
        drop.addEventListener('dragleave', () => drop.classList.remove('ring','ring-indigo-300'));
        drop.addEventListener('drop', (e) => {
            drop.classList.remove('ring','ring-indigo-300');
            const dt = e.dataTransfer;
            if (!dt || !dt.files || !dt.files.length) return;
            input.files = dt.files;
            if (typeof handler === 'function') handler({ target: input });
        });
    }

    // ---- Counter helpers ----
    updateCounterChars() {
        const cm = document.getElementById('counterMessage');
        const label = document.getElementById('counterChars');
        if (!cm || !label) return;
        label.textContent = `${cm.value.length}`;
    }

    resetCounterMessage() {
        const cm = document.getElementById('counterMessage');
        if (!cm) return;
        cm.value = '';
        this.updateCounterChars();
    }

    applyToneToCounter() {
        const cm = document.getElementById('counterMessage');
        const tone = document.getElementById('toneSelect');
        if (!cm || !tone) return;
        const base = cm.value.trim();
        const prefix = tone.value === 'empathic' ? this.t('tone_empathic_prefix')
                      : tone.value === 'authoritative' ? this.t('tone_authoritative_prefix')
                      : '';
        // Avoid stacking prefixes repeatedly
        const prefixes = [this.t('tone_empathic_prefix'), this.t('tone_authoritative_prefix')].filter(Boolean);
        let stripped = base;
        prefixes.forEach(p => { if (stripped.startsWith(p)) stripped = stripped.slice(p.length); });
        cm.value = `${prefix}${stripped}`.trim();
        this.updateCounterChars();
    }

    // ---- Social engineering cues ----
    detectSocialEngineering(text) {
        const t = (text || '').toLowerCase();
        const cues = [];
        if (/(urgent|immediately|act now|before it's deleted|last chance)/.test(t)) cues.push({ key: 'cue_urgency' });
        if (/(doctors don't want you to know|secret|insiders say|trust me)/.test(t)) cues.push({ key: 'cue_authority' });
        if (/(terrifying|danger|fear|risk|deadly)/.test(t)) cues.push({ key: 'cue_fear' });
        if (/(limited time|only a few|scarce|rare)/.test(t)) cues.push({ key: 'cue_scarcity' });
        if (/(people like us|they don't want us|our group|their group)/.test(t)) cues.push({ key: 'cue_tribalism' });
        return { cues, tip: this.t('cue_tip') };
    }

    renderSocialEngineering(result) {
        const wrap = document.getElementById('seBadges');
        const tip = document.getElementById('seTip');
        if (!wrap || !tip) return;
        wrap.innerHTML = '';
        (result.cues || []).forEach(c => {
            const badge = document.createElement('span');
            badge.className = 'px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800';
            badge.textContent = this.t(c.key);
            wrap.appendChild(badge);
        });
        tip.textContent = result.tip || '';
    }

    // ---- Challenge + Timeline rendering ----
    populateChallenge(data) {
        const rList = document.getElementById('retrievalList');
        const reasonList = document.getElementById('reasoningList');
        if (rList) {
            rList.innerHTML = '';
            (data.retrieval || []).forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${item.url}" target="_blank" class="text-indigo-600 hover:underline">${item.title}</a> <span class="text-xs text-gray-500">(${Math.round((item.confidence||0)*100)}%)</span>`;
                rList.appendChild(li);
            });
        }
        if (reasonList) {
            reasonList.innerHTML = '';
            (data.reasoning || []).forEach(r => {
                const li = document.createElement('li');
                li.textContent = r;
                reasonList.appendChild(li);
            });
        }
    }

    populateTimeline(items) {
        // Ensure a timeline container exists inside results
        const analysis = document.getElementById('analysisResults');
        if (!analysis) return;
        let block = document.getElementById('timelineBlock');
        if (!block) {
            block = document.createElement('div');
            block.id = 'timelineBlock';
            block.className = 'mt-6';
            block.innerHTML = `
                <h3 class="text-xl font-semibold mb-3">${this.t('t_timeline_title')}</h3>
                <div id="timelineList" class="space-y-3"></div>
            `;
            analysis.appendChild(block);
        }
        const list = block.querySelector('#timelineList');
        if (!list) return;
        list.innerHTML = '';
        (items || []).forEach((it) => {
            const row = document.createElement('div');
            row.className = 'timeline-item flex items-center space-x-3 p-3 bg-white rounded border';
            row.innerHTML = `
                <img class="timeline-thumb" src="${it.thumb}" alt="${it.platform}">
                <div class="flex-1">
                    <div class="text-sm font-medium">${it.title}</div>
                    <div class="text-xs text-gray-500">${it.platform} • ${it.date}</div>
                </div>
            `;
            list.appendChild(row);
            // reveal animation
            requestAnimationFrame(() => row.classList.add('show'));
        });
    }

    // ---- Visual polish ----
    launchConfetti(durationMs = 1200, count = 120) {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width = window.innerWidth;
        const H = canvas.height = window.innerHeight;
        const colors = ['#4f46e5','#06b6d4','#10b981','#f59e0b','#ef4444','#8b5cf6'];
        const parts = Array.from({ length: count }).map(() => ({
            x: Math.random() * W,
            y: -20 - Math.random() * H * 0.2,
            r: 4 + Math.random() * 4,
            vx: -2 + Math.random() * 4,
            vy: 2 + Math.random() * 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            a: 1
        }));

        let start = performance.now();
        function frame(ts) {
            const elapsed = ts - start;
            ctx.clearRect(0, 0, W, H);
            parts.forEach(p => {
                p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.a *= 0.996;
                ctx.globalAlpha = Math.max(0, p.a);
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.globalAlpha = 1;
            if (elapsed < durationMs) requestAnimationFrame(frame);
            else ctx.clearRect(0, 0, W, H);
        }
        requestAnimationFrame(frame);
    }

    addRipple(e) {
        const target = e.currentTarget || e.target;
        if (!target) return;
        target.classList.add('ripple-parent');
        const rect = target.getBoundingClientRect();
        const circle = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        circle.className = 'ripple-circle';
        circle.style.width = circle.style.height = `${size}px`;
        circle.style.left = `${e.clientX - rect.left - size / 2}px`;
        circle.style.top = `${e.clientY - rect.top - size / 2}px`;
        target.appendChild(circle);
        circle.addEventListener('animationend', () => circle.remove());
    }

    setupParallax() {
        const els = document.querySelectorAll('.parallax');
        if (!els.length) return;
        window.addEventListener('scroll', () => {
            const y = window.scrollY || window.pageYOffset;
            els.forEach((el, i) => {
                const speed = 0.1 + (i % 5) * 0.05;
                el.style.transform = `translateY(${y * speed}px)`;
            });
        }, { passive: true });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Dark mode
    initDarkMode() {
        const saved = localStorage.getItem('satyarathi_dark');
        if (saved === '1') {
            document.body.classList.add('dark-mode');
        }
    }
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('satyarathi_dark', isDark ? '1' : '0');
        this.showNotification(isDark ? 'Dark mode on' : 'Dark mode off', 'info');
    }

    // Counter message copy
    copyCounterMessage() {
        const cm = document.getElementById('counterMessage');
        if (!cm) return;
        navigator.clipboard.writeText(cm.value).then(() => {
            this.showNotification('Counter-message copied to clipboard', 'success');
        });
    }

    // FAQ accordion
    setupAccordions() {
        const items = document.querySelectorAll('.accordion-item');
        items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            const body = item.querySelector('.accordion-body');
            if (header && body) {
                header.addEventListener('click', () => {
                    body.classList.toggle('hidden');
                    item.classList.toggle('open');
                });
            }
        });
    }

    // Animated counters when visible
    observeCounters() {
        const counters = document.querySelectorAll('.counter');
        if (!counters.length) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        counters.forEach(c => obs.observe(c));
    }
    animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        let current = 0;
        const step = Math.ceil(target / 60);
        const tick = () => {
            current += step;
            if (current >= target) {
                el.textContent = target;
            } else {
                el.textContent = current;
                requestAnimationFrame(tick);
            }
        };
        requestAnimationFrame(tick);
    }

    // Keyboard shortcuts
    handleShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to analyze
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.analyzeContent();
            }
            // 1/2/3 to switch tabs
            if (!e.ctrlKey && !e.metaKey && ['1','2','3'].includes(e.key)) {
                const map = { '1': 'text', '2': 'image', '3': 'audio' };
                this.switchTab(map[e.key]);
            }
            // D to toggle dark mode
            if (!e.ctrlKey && !e.metaKey && (e.key === 'd' || e.key === 'D')) {
                this.toggleDarkMode();
            }
        });
    }

    // ---- i18n helpers ----
    buildTranslations() {
        return {
            en: {
                hero_title: 'Stop Misinformation in Its Tracks',
                hero_sub: 'Satyarathi uses advanced AI to detect misinformation across text, images, and audio. Get instant fact-checks, learn media literacy, and share verified information.',
                try_demo: 'Try Demo',
                learn_more: 'Learn More',
                demo_title: 'Check Any Content for Misinformation',
                analyze_btn: 'Analyze Content',
                msg_enter_text: 'Please enter some text to analyze.',
                msg_offline_mock: 'Using demo analysis (offline/mock).',
                msg_lang_changed: 'Language updated.',
                t_analyzing: 'Analyzing content...',
                t_risk_title: 'Risk Assessment',
                t_evidence_title: 'Evidence',
                t_why_title: 'Why This Is Suspicious',
                t_counter_title: 'Suggested Counter-Message',
                t_learn_title: 'Learn How to Spot This',
                t_start_lesson: 'Start Micro-Lesson',
                msg_choose_file: 'Please choose a file to analyze.',
                msg_file_selected: 'File selected',
                t_se_title: 'Social Engineering Cues',
                t_tone_label: 'Tone',
                t_challenge_toggle: 'Challenge the model: see why',
                t_sources_title: 'Top sources',
                t_reasoning_title: 'Reasoning trace (abridged)',
                t_disagree_label: 'Disagree? Tell us why',
                msg_note_required: 'Please add a short note.',
                msg_feedback_received: 'Thanks for your feedback!',
                cue_urgency: 'Urgency',
                cue_authority: 'False Authority',
                cue_fear: 'Fear Appeal',
                cue_scarcity: 'Scarcity',
                cue_tribalism: 'Tribalism',
                cue_tip: 'These cues aim to trigger quick reactions. Slow down and verify.',
                tone_empathic_prefix: 'I understand your concern. ',
                tone_authoritative_prefix: 'According to verified sources: ',
                t_progress_upload: 'Uploading...',
                t_timeline_title: 'Provenance Timeline'
            },
            hi: {
                hero_title: 'गलत जानकारी को यहीं रोकें',
                hero_sub: 'सत्यरथी उन्नत AI का उपयोग करके पाठ, छवि और ऑडियो में गलत सूचना का पता लगाता है। तुरंत तथ्य-जांच प्राप्त करें, मीडिया साक्षरता सीखें और सही जानकारी साझा करें।',
                try_demo: 'डेमो आज़माएँ',
                learn_more: 'और जानें',
                demo_title: 'किसी भी सामग्री की जाँच करें',
                analyze_btn: 'विश्लेषण करें',
                msg_enter_text: 'कृपया विश्लेषण के लिए कुछ पाठ दर्ज करें।',
                msg_offline_mock: 'डेमो विश्लेषण उपयोग हो रहा है (ऑफ़लाइन)।',
                msg_lang_changed: 'भाषा अपडेट हुई।',
                t_analyzing: 'सामग्री का विश्लेषण हो रहा है...',
                t_risk_title: 'जोखिम आकलन',
                t_evidence_title: 'सबूत',
                t_why_title: 'यह संदिग्ध क्यों है',
                t_counter_title: 'सुझाया गया जवाब संदेश',
                t_learn_title: 'इसे पहचानना सीखें',
                t_start_lesson: 'माइक्रो-लेसन शुरू करें',
                msg_choose_file: 'कृपया विश्लेषण के लिए फ़ाइल चुनें।',
                msg_file_selected: 'फ़ाइल चुनी गई',
                t_se_title: 'सोशल इंजीनियरिंग संकेत',
                t_tone_label: 'टोन',
                t_challenge_toggle: 'मॉडल को चुनौती दें: कारण देखें',
                t_sources_title: 'मुख्य स्रोत',
                t_reasoning_title: 'तर्क श्रृंखला (संक्षेप)',
                t_disagree_label: 'असहमत हैं? कारण लिखें',
                msg_note_required: 'कृपया एक छोटा नोट जोड़ें।',
                msg_feedback_received: 'फीडबैक के लिए धन्यवाद!',
                cue_urgency: 'तत्कालता',
                cue_authority: 'झूठा प्राधिकार',
                cue_fear: 'भय अपील',
                cue_scarcity: 'कमी',
                cue_tribalism: 'गुटवाद',
                cue_tip: 'ये संकेत जल्दबाजी करवाते हैं—ठहरें और सत्यापित करें।',
                tone_empathic_prefix: 'मैं आपकी चिंता समझता/समझती हूँ। ',
                tone_authoritative_prefix: 'विश्वसनीय स्रोतों के अनुसार: ',
                t_progress_upload: 'अपलोड हो रहा है...',
                t_timeline_title: 'मूल स्रोत समयरेखा'
            },
            ta: {
                hero_title: 'தவறான தகவலை இங்கேயே நிறுத்துங்கள்',
                hero_sub: 'சத்யரதி மேம்பட்ட AI-யை பயன்படுத்தி உரை, படம், ஆடியோ ஆகியவற்றில் தவறான தகவலை கண்டறிகிறது. உடனடி உண்மைச் சரிபார்ப்பு, ஊடக அறிவை கற்றுக்கொள்ளவும், நம்பகமான தகவலை பகிரவும்.',
                try_demo: 'டெமோ முயற்சி',
                learn_more: 'மேலும் அறிய',
                demo_title: 'எந்த உள்ளடக்கத்தையும் சரிபார்க்கவும்',
                analyze_btn: 'பகுப்பாய்வு செய்ய',
                msg_enter_text: 'தயவு செய்து பகுப்பாய்வுக்கு உரையை உள்ளிடவும்.',
                msg_offline_mock: 'டெமோ பகுப்பாய்வு பயன்படுத்தப்படுகிறது (ஆஃப்லைன்).',
                msg_lang_changed: 'மொழி புதுப்பிக்கப்பட்டது.',
                t_analyzing: 'உள்ளடக்கம் பகுப்பாய்வு செய்யப்படுகிறது...',
                t_risk_title: 'ஆபத்து மதிப்பீடு',
                t_evidence_title: 'சான்றுகள்',
                t_why_title: 'ஏன் இது சந்தேகமளிக்கிறது',
                t_counter_title: 'பரிந்துரைக்கப்படும் எதிர் செய்தி',
                t_learn_title: 'இதை கண்டறிவது எப்படி',
                t_start_lesson: 'சிறு பாடத்தை தொடங்கு',
                msg_choose_file: 'பகுப்பாய்வுக்காக கோப்பை தேர்வு செய்யவும்.',
                msg_file_selected: 'கோப்பு தேர்ந்தெடுக்கப்பட்டது',
                t_se_title: 'சோஷியல் என்ஜினியரிங் குறிப்புகள்',
                t_tone_label: 'தொனி',
                t_challenge_toggle: 'மாதிரியை சவால் செய்யுங்கள்: காரணம் பார்க்க',
                t_sources_title: 'முக்கிய ஆதாரங்கள்',
                t_reasoning_title: 'யூக தடம் (சுருக்கம்)',
                t_disagree_label: 'ஏற்ப்படவில்லையா? காரணம் கூறுங்கள்',
                msg_note_required: 'தயவு செய்து ஒரு குறுகிய குறிப்பைச் சேர்க்கவும்.',
                msg_feedback_received: 'உங்கள் கருத்துக்கு நன்றி!',
                cue_urgency: 'அவசரம்',
                cue_authority: 'தவறான அதிகாரம்',
                cue_fear: 'பயம் தூண்டும்',
                cue_scarcity: 'வறுமை/குறைவு',
                cue_tribalism: 'குழு பாகுபாடு',
                cue_tip: 'இந்த குறிப்புகள் வேகமாகச் செயல்பட தூண்டும். ஒரு நிமிஷம் நிறுத்தி சரிபார்க்கவும்.',
                tone_empathic_prefix: 'உங்கள் கவலை புரிகிறது. ',
                tone_authoritative_prefix: 'உறுதி செய்யப்பட்ட ஆதாரங்கள் படி: ',
                t_progress_upload: 'பதிவேற்றம் நடைபெறுகிறது...',
                t_timeline_title: 'மூல ஆதார காலவரிசை'
            },
            bn: {
                hero_title: 'ভুল তথ্য এখানেই থামান',
                hero_sub: 'সত্যরথী উন্নত AI ব্যবহার করে লেখা, ছবি ও অডিওতে ভুল তথ্য শনাক্ত করে। দ্রুত ফ্যাক্ট-চেক পান, মিডিয়া লিটারেসি শিখুন এবং নির্ভরযোগ্য তথ্য শেয়ার করুন।',
                try_demo: 'ডেমো দেখুন',
                learn_more: 'আরও জানুন',
                demo_title: 'যেকোনো কন্টেন্ট যাচাই করুন',
                analyze_btn: 'বিশ্লেষণ করুন',
                msg_enter_text: 'বিশ্লেষণের জন্য কিছু লিখুন।',
                msg_offline_mock: 'ডেমো বিশ্লেষণ ব্যবহার হচ্ছে (অফলাইনে)।',
                msg_lang_changed: 'ভাষা আপডেট হয়েছে।',
                t_analyzing: 'বিশ্লেষণ করা হচ্ছে...',
                t_risk_title: 'ঝুঁকি মূল্যায়ন',
                t_evidence_title: 'প্রমাণ',
                t_why_title: 'কেন এটি সন্দেহজনক',
                t_counter_title: 'প্রস্তাবিত পাল্টা বার্তা',
                t_learn_title: 'এটি কীভাবে বোঝা যায়',
                t_start_lesson: 'মাইক্রো-লেসন শুরু করুন',
                msg_choose_file: 'অনুগ্রহ করে বিশ্লেষণের জন্য ফাইল নির্বাচন করুন।',
                msg_file_selected: 'ফাইল নির্বাচন করা হয়েছে',
                t_se_title: 'সোশ্যাল ইঞ্জিনিয়ারিং সংকেত',
                t_tone_label: 'টোন',
                t_challenge_toggle: 'মডেলকে চ্যালেঞ্জ করুন: কারণ দেখুন',
                t_sources_title: 'শীর্ষ উৎস',
                t_reasoning_title: 'যুক্তির ধাপ (সংক্ষিপ্ত)',
                t_disagree_label: 'অসম্মত? কারণ লিখুন',
                msg_note_required: 'একটি ছোট নোট দিন।',
                msg_feedback_received: 'আপনার মতামতের জন্য ধন্যবাদ!',
                cue_urgency: 'তাড়াহুড়ো',
                cue_authority: 'মিথ্যা কর্তৃত্ব',
                cue_fear: 'ভয় দেখানো',
                cue_scarcity: 'দুর্লভতা',
                cue_tribalism: 'দলীয়তা',
                cue_tip: 'এসব কৌশল তাড়াহুড়ো করাতে চায়—একটু থামুন ও যাচাই করুন।',
                tone_empathic_prefix: 'আপনার উদ্বেগ বুঝতে পারছি। ',
                tone_authoritative_prefix: 'নির্ভরযোগ্য সূত্র অনুযায়ী: ',
                t_progress_upload: 'আপলোড হচ্ছে...',
                t_timeline_title: 'সূত্রের টাইমলাইন'
            },
            mr: {
                hero_title: 'चुकीची माहिती इथेच थांबवा',
                hero_sub: 'सत्यरथी प्रगत AI वापरून मजकूर, प्रतिमा आणि ऑडिओमध्ये चुकीची माहिती ओळखतो. त्वरित फॅक्ट-चेक मिळवा, मीडिया साक्षरता शिका आणि योग्य माहिती शेअर करा.',
                try_demo: 'डेमो पाहा',
                learn_more: 'अधिक जाणून घ्या',
                demo_title: 'कोणतीही सामग्री तपासा',
                analyze_btn: 'विश्लेषण करा',
                msg_enter_text: 'कृपया विश्लेषणासाठी मजकूर टाका.',
                msg_offline_mock: 'डेमो विश्लेषण वापरले जात आहे (ऑफलाइन).',
                msg_lang_changed: 'भाषा अपडेट झाली.',
                t_analyzing: 'मजकूराचे विश्लेषण चालू आहे...',
                t_risk_title: 'जोखीम मूल्यांकन',
                t_evidence_title: 'पुरावे',
                t_why_title: 'हे संशयास्पद का आहे',
                t_counter_title: 'सुचवलेला प्रतिवाद संदेश',
                t_learn_title: 'हे कसे ओळखायचे',
                t_start_lesson: 'मायक्रो-लेसन सुरू करा',
                msg_choose_file: 'कृपया विश्लेषणासाठी फाइल निवडा.',
                msg_file_selected: 'फाइल निवडली',
                t_se_title: 'सोशल इंजीनियरिंग संकेत',
                t_tone_label: 'टोन',
                t_challenge_toggle: 'मॉडेलला आव्हान द्या: कारण पाहा',
                t_sources_title: 'शीर्ष स्रोत',
                t_reasoning_title: 'युक्तिवादाचा मागोवा (संक्षेप)',
                t_disagree_label: 'असहमत? कारण सांगा',
                msg_note_required: 'कृपया एक छोटा टीप जोडा.',
                msg_feedback_received: 'तुमच्या प्रतिसादाबद्दल धन्यवाद!',
                cue_urgency: 'तातडी',
                cue_authority: 'खोटा अधिकार',
                cue_fear: 'भीती निर्माण',
                cue_scarcity: 'टंचाई',
                cue_tribalism: 'गटवाद',
                cue_tip: 'हे संकेत घाई करायला लावतात—थोडा थांबा आणि पडताळा करा.',
                tone_empathic_prefix: 'तुमची चिंता मला समजते. ',
                tone_authoritative_prefix: 'विश्वसनीय स्रोतांनुसार: ',
                t_progress_upload: 'अपलोड सुरू आहे...',
                t_timeline_title: 'उत्पत्ती टाइमलाइन'
            },
            te: {
                hero_title: 'తప్పుడు సమాచారాన్ని ఇక్కడే ఆపండి',
                hero_sub: 'సత్యరథి అధునాతన AI తో పాఠ్యం, చిత్రం, ఆడియోలో తప్పుడు సమాచారాన్ని గుర్తిస్తుంది. వెంటనే ఫ్యాక్ట్-చెక్ పొందండి, మీడియా లిటరసీ నేర్చుకోండి.',
                try_demo: 'డెమో చూడండి',
                learn_more: 'మరింత తెలుసుకోండి',
                demo_title: 'ఏదైనా కంటెంట్‌ను తనిఖీ చేయండి',
                analyze_btn: 'విశ్లేషించండి',
                msg_enter_text: 'దయచేసి విశ్లేషణ కోసం టెక్స్ట్ ఎంటర్ చేయండి.',
                msg_offline_mock: 'డెమో విశ్లేషణ ఉపయోగంలో ఉంది (ఆఫ్లైన్).',
                msg_lang_changed: 'భాష నవీకరించబడింది.',
                t_analyzing: 'కంటెంట్ విశ్లేషణలో ఉంది...',
                t_risk_title: 'ప్రమాద మూల్యాంకనం',
                t_evidence_title: 'సాక్ష్యాలు',
                t_why_title: 'ఇది అనుమానాస్పదంగా ఎందుకు ఉంది',
                t_counter_title: 'సూచించిన ప్రత్యుత్తర సందేశం',
                t_learn_title: 'దీన్ని ఎలా గుర్తించాలి',
                t_start_lesson: 'మైక్రో-పాఠాన్ని ప్రారంభించండి',
                msg_choose_file: 'దయచేసి విశ్లేషణ కోసం ఫైల్ ఎంచుకోండి.',
                msg_file_selected: 'ఫైల్ ఎంచుకోబడింది',
                t_se_title: 'సోషియల్ ఇంజనీరింగ్ సంకేతాలు',
                t_tone_label: 'టోన్',
                t_challenge_toggle: 'మోడల్‌ను సవాలు చేయండి: కారణం చూడండి',
                t_sources_title: 'టాప్ వనరులు',
                t_reasoning_title: 'తర్క ఆచరణ (సంక్షిప్తం)',
                t_disagree_label: 'అసమ్మతి? కారణం చెప్పండి',
                msg_note_required: 'దయచేసి చిన్న నోట్ జోడించండి.',
                msg_feedback_received: 'మీ అభిప్రాయం కు ధన్యవాదాలు!',
                cue_urgency: 'తక్షణం',
                cue_authority: 'తప్పుడు అధికార',
                cue_fear: 'భయపెట్టడం',
                cue_scarcity: 'అరుదు',
                cue_tribalism: 'గుంపుదనం',
                cue_tip: 'ఈ సంకేతాలు త్వరగా స్పందించమని ఒత్తిడి చేస్తాయి—ఒక క్షణం ఆపి ధృవీకరించండి.',
                tone_empathic_prefix: 'మీ ఆందోళనను అర్థం చేసుకున్నాను. ',
                tone_authoritative_prefix: 'నిర్ధారిత వనరుల ప్రకారం: ',
                t_progress_upload: 'అప్‌లోడ్ జరుగుతోంది...',
                t_timeline_title: 'మూలాధార టైమ్‌లైన్'
            },
            kn: {
                hero_title: 'ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ಇಲ್ಲಿಯೇ ನಿಲ್ಲಿಸಿ',
                hero_sub: 'ಸತ್ಯರಥಿ ಉನ್ನತ AI ಬಳಸಿ ಪಠ್ಯ, ಚಿತ್ರ, ಆಡಿಯೋಗಳಲ್ಲಿ ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ. ತ್ವರಿತ ಫ್ಯಾಕ್ಟ್-ಚೆಕ್ ಪಡೆಯಿರಿ, ಮಾಧ್ಯಮ ಸಾಕ್ಷರತೆ ಕಲಿಯಿರಿ.',
                try_demo: 'ಡೆಮೋ ಪ್ರಯತ್ನಿಸಿ',
                learn_more: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
                demo_title: 'ಯಾವುದೇ ವಿಷಯವನ್ನು ಪರಿಶೀಲಿಸಿ',
                analyze_btn: 'ವಿಶ್ಲೇಷಿಸಿ',
                msg_enter_text: 'ದಯವಿಟ್ಟು ವಿಶ್ಲೇಷಣೆಗೆ ಪಠ್ಯ ನಮೂದಿಸಿ.',
                msg_offline_mock: 'ಡೆಮೋ ವಿಶ್ಲೇಷಣೆ ಬಳಸಲಾಗುತ್ತಿದೆ (ಆಫ್ಲೈನ್).',
                msg_lang_changed: 'ಭಾಷೆ ನವೀಕರಿಸಲಾಗಿದೆ.',
                t_analyzing: 'ವಿಷಯವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
                t_risk_title: 'ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ',
                t_evidence_title: 'ಸಾಕ್ಷ್ಯಗಳು',
                t_why_title: 'ಇದು ಶಂಕಾಸ್ಪದವಾಗಿರುವುದೇಕೆ',
                t_counter_title: 'ಸೂಚಿಸಲಾದ ಪ್ರತಿಕ್ರಿಯಾ ಸಂದೇಶ',
                t_learn_title: 'ಇದನ್ನು ಹೇಗೆ ಗುರುತಿಸಬೇಕು',
                t_start_lesson: 'ಮೈಕ್ರೋ-ಪಾಠವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
                msg_choose_file: 'ದಯವಿಟ್ಟು ವಿಶ್ಲೇಷಣೆಗೆ ಕಡತ ಆಯ್ಕೆಮಾಡಿ.',
                msg_file_selected: 'ಕಡತ ಆಯ್ಕೆಯಾಗಿದೆ',
                t_se_title: 'ಸೋಶಿಯಲ್ ಎಂಜಿನಿಯರಿಂಗ್ ಸೂಚನೆಗಳು',
                t_tone_label: 'ಧಾಟಿ',
                t_challenge_toggle: 'ಮಾದರಿಯನ್ನು ಸವಾಲು ಮಾಡಿ: ಕಾರಣ ನೋಡಿ',
                t_sources_title: 'ಅಗ್ರ ಮೂಲಗಳು',
                t_reasoning_title: 'ತಾರ್ಕಿಕ ಹಾದಿ (ಸಂಕ್ಷಿಪ್ತ)',
                t_disagree_label: 'ಒಪ್ಪದಿರಾ? ಕಾರಣ ತಿಳಿಸಿ',
                msg_note_required: 'ದಯವಿಟ್ಟು ಒಂದು ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ.',
                msg_feedback_received: 'ನಿಮ್ಮ ಅಭಿಪ್ರಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು!',
                cue_urgency: 'ತುರ್ತು',
                cue_authority: 'ತಪ್ಪುಾಧಿಕಾರ',
                cue_fear: 'ಭಯ ಹುಟ್ಟಿಸುವುದು',
                cue_scarcity: 'ಕಮಿಯಾಗಿರುವುದು',
                cue_tribalism: 'ಗೊಂಪುಗಾರಿಕೆ',
                cue_tip: 'ಈ ಸೂಚನೆಗಳು ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ಒತ್ತಡ ಮಾಡುತ್ತವೆ—ಕ್ಷಣ ಮಾತ್ರ ನಿಲ್ಲಿಸಿ ಪರಿಶೀಲಿಸಿ.',
                tone_empathic_prefix: 'ನಿಮ್ಮ ಚಿಂತೆಯನ್ನು ನಾನು ಅರ್ಥೈಸಿದ್ದೇನೆ. ',
                tone_authoritative_prefix: 'ದೃಢೀಕೃತ ಮೂಲಗಳ ಪ್ರಕಾರ: ',
                t_progress_upload: 'ಅಪ್ಲೋಡ್ ನಡೆಯುತ್ತಿದೆ...',
                t_timeline_title: 'ಮೂಲ ಕಾಲರೇಖೆ'
            },
            ml: {
                hero_title: 'തെറ്റായ വിവരങ്ങളെ ഇവിടെ തന്നെ നിര്‍ത്തുക',
                hero_sub: 'സത്യരഥി ടെക്‌സ്‌റ്റ്, ചിത്രം, ഓഡിയോ എന്നിവയില്‍ തെറ്റായ വിവരങ്ങളെ കണ്ടെത്താന്‍ പുരോഗമിച്ച AI ഉപയോഗിക്കുന്നു. ഉടന്‍ ഫാക്റ്റ്-ചെക്ക് ലഭിക്കുക, മീഡിയ ലിറ്ററസി പഠിക്കുക.',
                try_demo: 'ഡെമോ നോക്കുക',
                learn_more: 'കൂടുതല്‍ അറിയുക',
                demo_title: 'ഏത് ഉള്ളടക്കവും പരിശോധിക്കുക',
                analyze_btn: 'വിശകലനം ചെയ്യുക',
                msg_enter_text: 'ദയവായി വിശകലനത്തിന് ടെക്സ്റ്റ് നല്‍കുക.',
                msg_offline_mock: 'ഡെമോ വിശകലനം ഉപയോഗിക്കുന്നു (ഓഫ്‌ലൈന്‍).',
                msg_lang_changed: 'ഭാഷ പുതുക്കി.',
                t_analyzing: 'ഉള്ളടക്കം വിശകലനം ചെയ്യുന്നു...',
                t_risk_title: 'അപകട വിലയിരുത്തല്‍',
                t_evidence_title: 'പ്രമാണങ്ങള്‍',
                t_why_title: 'ഇത് സംശയാസ്പദമാകാന്‍ കാരണം',
                t_counter_title: 'ശുപാര്‍ശ ചെയ്യുന്ന മറുപടി സന്ദേശം',
                t_learn_title: 'ഇത് എങ്ങനെ തിരിച്ചറിയാം',
                t_start_lesson: 'മൈക്രോ-പാഠം ആരംഭിക്കുക',
                msg_choose_file: 'ദയവായി വിശകലനത്തിന് ഫയല്‍ തിരഞ്ഞെടുക്കുക.',
                msg_file_selected: 'ഫയല്‍ തിരഞ്ഞെടുക്കപ്പെട്ടു',
                t_se_title: 'സോഷ്യല്‍ എന്‍ജിനീയറിങ് സൂചനകള്‍',
                t_tone_label: 'ടോണ്‍',
                t_challenge_toggle: 'മോഡലിനെ ചോദ്യം ചെയ്യുക: കാരണം കാണുക',
                t_sources_title: 'മുഖ്യ ഉറവിടങ്ങള്‍',
                t_reasoning_title: 'തര്‍ക്കത്തിന്റെ അടയാളം (ചുരുക്കം)',
                t_disagree_label: 'വിരുദ്ധമാണോ? കാരണം പറയുക',
                msg_note_required: 'ദയവായി ചെറിയ കുറിപ്പ് ചേര്‍ക്കുക.',
                msg_feedback_received: 'നിങ്ങളുടെ പ്രതികരണത്തിന് നന്ദി!',
                cue_urgency: 'അവസരം',
                cue_authority: 'തെറ്റായ അധികാരം',
                cue_fear: 'ഭയം സൃഷ്ടിക്കല്‍',
                cue_scarcity: 'അഭാവം',
                cue_tribalism: 'ഗോത്രവാദം',
                cue_tip: 'ഈ സൂചനകള്‍ വേഗത്തില്‍ പ്രതികരിക്കാന്‍ പ്രേരിപ്പിക്കുന്നു—ഒരു നിമിഷം നില്‍ക്കുക, പരിശോധിക്കുക.',
                tone_empathic_prefix: 'നിങ്ങളുടെ ആശങ്ക മനസിലാക്കുന്നു. ',
                tone_authoritative_prefix: 'സ്ഥിരീകരിച്ച ഉറവിടങ്ങള്‍ പ്രകാരം: ',
                t_progress_upload: 'അപ്‌ലോഡ് ചെയ്യുന്നു...',
                t_timeline_title: 'ഉത്ഭവ ടൈംലൈന്‍'
            }
        };
    }

    t(key) {
        const pack = this.i18n[this.currentLanguage] || this.i18n.en;
        return pack[key] || this.i18n.en[key] || key;
    }

    applyTranslations() {
        const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setText('t_hero_title', this.t('hero_title'));
        setText('t_hero_sub', this.t('hero_sub'));
        setText('t_try_demo', this.t('try_demo'));
        setText('t_learn_more', this.t('learn_more'));
        setText('t_demo_title', this.t('demo_title'));
        setText('t_analyze_btn', this.t('analyze_btn'));
        setText('t_analyzing', this.t('t_analyzing'));
        setText('t_risk_title', this.t('t_risk_title'));
        setText('t_evidence_title', this.t('t_evidence_title'));
        setText('t_why_title', this.t('t_why_title'));
        setText('t_counter_title', this.t('t_counter_title'));
        setText('t_learn_title', this.t('t_learn_title'));
        setText('t_start_lesson', this.t('t_start_lesson'));
        setText('t_se_title', this.t('t_se_title'));
        setText('t_tone_label', this.t('t_tone_label'));
        setText('t_challenge_toggle', this.t('t_challenge_toggle'));
        setText('t_sources_title', this.t('t_sources_title'));
        setText('t_reasoning_title', this.t('t_reasoning_title'));
        setText('t_disagree_label', this.t('t_disagree_label'));
        setText('t_progress_upload', this.t('t_progress_upload'));
        setText('t_timeline_title', this.t('t_timeline_title'));
        const ta = document.getElementById('textContent');
        if (ta) ta.placeholder = this.t('demo_title');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SatyarathiApp();
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.lesson-card, .grid > div');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
