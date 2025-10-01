// Demo Configuration for Satyarathi Platform
// This file contains mock data and configuration for demonstration purposes

const DEMO_CONFIG = {
    // API Configuration
    api: {
        baseUrl: 'https://api.satyarathi.ai/v1',
        endpoints: {
            analyze: '/analyze',
            factCheck: '/fact-check',
            lessons: '/lessons',
            translate: '/translate'
        },
        timeout: 30000,
        retryAttempts: 3
    },

    // Supported Languages
    languages: {
        en: { name: 'English', native: 'English', flag: '🇺🇸' },
        hi: { name: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
        bn: { name: 'Bengali', native: 'বাংলা', flag: '🇧🇩' },
        ta: { name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
        te: { name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
        mr: { name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
        kn: { name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
        ml: { name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' }
    },

    // Risk Assessment Thresholds
    riskThresholds: {
        low: { min: 0, max: 30, color: '#10b981', label: 'LOW RISK' },
        medium: { min: 31, max: 70, color: '#f59e0b', label: 'MEDIUM RISK' },
        high: { min: 71, max: 100, color: '#ef4444', label: 'HIGH RISK' }
    },

    // Mock Analysis Results
    mockResults: {
        text: {
            healthMisinformation: {
                risk: 'high',
                score: 85,
                evidence: [
                    {
                        type: 'refuting',
                        text: 'No peer-reviewed studies support this claim',
                        source: 'PubMed Database Search',
                        reliability: 0.95,
                        url: 'https://pubmed.ncbi.nlm.nih.gov'
                    },
                    {
                        type: 'refuting',
                        text: 'Similar claims debunked by multiple fact-checkers',
                        source: 'AltNews, BOOMlive, India Today',
                        reliability: 0.92,
                        url: 'https://altnews.in/fact-check'
                    },
                    {
                        type: 'supporting',
                        text: 'Uses emotional language typical of health misinformation',
                        source: 'Linguistic Pattern Analysis',
                        reliability: 0.78,
                        url: null
                    }
                ],
                explanation: 'This content exhibits multiple characteristics of health misinformation: lack of scientific evidence, emotional appeals, and similarity to previously debunked claims. The language uses fear-based tactics to encourage sharing without verification.',
                learningTip: 'Health claims should always be verified through peer-reviewed medical journals. Be suspicious of content that uses urgent language or asks you to share immediately.',
                provenanceTimeline: [
                    { date: '2024-01-15', event: 'First detected on social media', platform: 'Facebook' },
                    { date: '2024-01-16', event: 'Shared 1,200+ times', platform: 'WhatsApp' },
                    { date: '2024-01-17', event: 'Fact-checked and debunked', platform: 'AltNews' }
                ]
            },
            politicalMisinformation: {
                risk: 'medium',
                score: 65,
                evidence: [
                    {
                        type: 'refuting',
                        text: 'Quote taken out of context from 2019 speech',
                        source: 'Original Video Archive',
                        reliability: 0.98,
                        url: 'https://archive.org/details/speech-2019'
                    },
                    {
                        type: 'supporting',
                        text: 'Uses selective editing to change meaning',
                        source: 'Video Analysis',
                        reliability: 0.85,
                        url: null
                    }
                ],
                explanation: 'This appears to be a genuine quote but taken out of its original context, changing the intended meaning. This is a common tactic in political misinformation.',
                learningTip: 'Always seek the full context of quotes and speeches. Look for the original source and surrounding statements.',
                provenanceTimeline: [
                    { date: '2019-03-10', event: 'Original speech delivered', platform: 'Official Channel' },
                    { date: '2024-01-20', event: 'Edited clip surfaces', platform: 'Twitter' },
                    { date: '2024-01-21', event: 'Context provided by fact-checkers', platform: 'Multiple' }
                ]
            }
        },
        image: {
            manipulatedPhoto: {
                risk: 'high',
                score: 90,
                evidence: [
                    {
                        type: 'refuting',
                        text: 'Digital manipulation artifacts detected',
                        source: 'Forensic Image Analysis',
                        reliability: 0.94,
                        url: null
                    },
                    {
                        type: 'refuting',
                        text: 'Original unedited image found from 2018',
                        source: 'Reverse Image Search',
                        reliability: 0.96,
                        url: 'https://images.google.com'
                    }
                ],
                explanation: 'This image has been digitally manipulated. Our forensic analysis detected inconsistent lighting, shadow patterns, and compression artifacts typical of photo editing.',
                learningTip: 'Look for inconsistent lighting, shadows, and image quality. Use reverse image search to find original versions.',
                manipulationHeatmap: [
                    { region: 'face', confidence: 0.92, type: 'face_swap' },
                    { region: 'background', confidence: 0.78, type: 'background_replacement' }
                ]
            },
            contextMisuse: {
                risk: 'medium',
                score: 60,
                evidence: [
                    {
                        type: 'supporting',
                        text: 'Image is authentic and unmanipulated',
                        source: 'Digital Forensics',
                        reliability: 0.91,
                        url: null
                    },
                    {
                        type: 'refuting',
                        text: 'Photo taken in 2020, not during recent events',
                        source: 'EXIF Metadata Analysis',
                        reliability: 0.89,
                        url: null
                    }
                ],
                explanation: 'While the image itself is authentic, it is being used out of context. The photo was taken in 2020 but is being shared as if it shows recent events.',
                learningTip: 'Check image metadata for creation dates and use reverse image search to find when and where the photo was first published.'
            }
        },
        audio: {
            deepfakeAudio: {
                risk: 'high',
                score: 88,
                evidence: [
                    {
                        type: 'refuting',
                        text: 'AI-generated speech patterns detected',
                        source: 'Deepfake Detection Algorithm',
                        reliability: 0.91,
                        url: null
                    },
                    {
                        type: 'refuting',
                        text: 'Unnatural prosody and timing inconsistencies',
                        source: 'Voice Analysis',
                        reliability: 0.87,
                        url: null
                    }
                ],
                explanation: 'This audio appears to be AI-generated (deepfake). The speech patterns, timing, and prosody are inconsistent with natural human speech.',
                learningTip: 'Listen for unnatural pauses, robotic speech patterns, and inconsistent background noise that might indicate AI-generated audio.'
            },
            authenticAudio: {
                risk: 'low',
                score: 15,
                evidence: [
                    {
                        type: 'supporting',
                        text: 'Natural speech patterns and prosody',
                        source: 'Voice Analysis',
                        reliability: 0.93,
                        url: null
                    },
                    {
                        type: 'supporting',
                        text: 'Consistent background noise and acoustics',
                        source: 'Audio Forensics',
                        reliability: 0.89,
                        url: null
                    }
                ],
                explanation: 'This audio appears to be authentic with natural speech patterns and consistent acoustic properties.',
                learningTip: 'Authentic audio typically has consistent background noise, natural speech rhythms, and realistic acoustic properties.'
            }
        }
    },

    // Educational Content
    microLessons: {
        'reverse-image-search': {
            title: 'Master Reverse Image Search',
            duration: 45,
            difficulty: 'beginner',
            icon: '🔍',
            description: 'Learn to find the original source and context of any image',
            content: {
                steps: [
                    'Right-click on the image and select "Search Google for image"',
                    'Or visit images.google.com and click the camera icon',
                    'Upload the image file or paste the image URL',
                    'Look for the earliest occurrence from reliable sources',
                    'Check multiple search engines (Google, TinEye, Yandex) for comprehensive results'
                ],
                tips: [
                    'Focus on the earliest publication date',
                    'Verify the source credibility',
                    'Look for official or news organization uploads',
                    'Check image metadata when available'
                ]
            },
            quiz: {
                question: 'When doing reverse image search, what should you prioritize?',
                options: [
                    'The most recent occurrence of the image',
                    'The earliest occurrence from a reliable source',
                    'The image with the most social media shares',
                    'Any similar-looking image'
                ],
                correct: 1,
                explanation: 'Always prioritize the earliest occurrence from a reliable source to understand the original context and prevent misinformation spread.'
            }
        },
        'study-verification': {
            title: 'Verify Scientific Claims',
            duration: 60,
            difficulty: 'intermediate',
            icon: '🧬',
            description: 'Learn to identify misquoted or fabricated research',
            content: {
                steps: [
                    'Look for the actual study name and authors',
                    'Search for the study in peer-reviewed databases',
                    'Check the study methodology and sample size',
                    'Verify if the conclusions match the claims',
                    'Look for peer review and replication studies'
                ],
                redFlags: [
                    '"Studies show..." without naming the study',
                    'Cherry-picking specific data points',
                    'Misrepresenting correlation as causation',
                    'Citing retracted or predatory journals'
                ]
            },
            quiz: {
                question: 'What\'s the most reliable way to verify a scientific claim?',
                options: [
                    'Check social media discussions',
                    'Find and read the original peer-reviewed study',
                    'Look for news articles about the study',
                    'Ask friends and family for their opinions'
                ],
                correct: 1,
                explanation: 'Always try to access the original peer-reviewed study to verify scientific claims and understand the actual findings.'
            }
        },
        'emotional-manipulation': {
            title: 'Spot Emotional Manipulation',
            duration: 50,
            difficulty: 'beginner',
            icon: '🎭',
            description: 'Recognize when content uses emotions to bypass critical thinking',
            content: {
                tactics: [
                    {
                        name: 'Fear Appeals',
                        description: 'Using fear to motivate action',
                        examples: ['"This will destroy your health!"', '"Your family is in danger!"']
                    },
                    {
                        name: 'Urgency',
                        description: 'Creating false time pressure',
                        examples: ['"Share before it\'s deleted!"', '"Act now or it\'s too late!"']
                    },
                    {
                        name: 'False Authority',
                        description: 'Claiming expert endorsement without proof',
                        examples: ['"Doctors don\'t want you to know..."', '"Secret government study reveals..."']
                    },
                    {
                        name: 'Tribal Identity',
                        description: 'Appealing to group membership',
                        examples: ['"People like us believe..."', '"They don\'t want us to know..."']
                    }
                ]
            },
            quiz: {
                question: 'Which phrase is a common emotional manipulation tactic?',
                options: [
                    '"According to recent research published in..."',
                    '"Share this before they delete it!"',
                    '"More information available at the following link..."',
                    '"The study was conducted by researchers at..."'
                ],
                correct: 1,
                explanation: 'Urgency phrases like "share before it\'s deleted" are designed to make you act emotionally without thinking critically about the content.'
            }
        }
    },

    // Sample fact-check templates
    factCheckTemplates: {
        healthMisinformation: {
            title: 'Health Misinformation Detected',
            template: 'This claim about {topic} lacks scientific evidence. According to {authority}, the actual facts are: {facts}. Always consult healthcare professionals for medical advice.',
            variables: ['topic', 'authority', 'facts']
        },
        imageManipulation: {
            title: 'Manipulated Image Alert',
            template: 'This image has been digitally altered. The original photo was taken on {date} and shows {original_context}. The current version has been modified to {modification_type}.',
            variables: ['date', 'original_context', 'modification_type']
        }
    },

    // Browser extension configuration
    extension: {
        // Public store URLs (set your real URLs here)
        store: {
            chrome: 'https://chromewebstore.google.com/detail/satyarathi/XXXXXXXXXXXXXXX',
            firefox: 'https://addons.mozilla.org/en-US/firefox/addon/satyarathi/'
        },
        supportedSites: [
            'facebook.com',
            'twitter.com',
            'instagram.com',
            'whatsapp.com',
            'telegram.org',
            'youtube.com'
        ],
        quickActions: [
            { name: 'Quick Check', icon: '⚡', description: 'Fast analysis in 2 seconds' },
            { name: 'Deep Analysis', icon: '🔬', description: 'Comprehensive fact-check' },
            { name: 'Learn More', icon: '🎓', description: 'Educational content' },
            { name: 'Report', icon: '🚩', description: 'Flag for human review' }
        ]
    },

    // WhatsApp bot configuration
    whatsappBot: {
        phoneNumber: '+91-XXXX-SATYAR',
        commands: [
            { command: '/check', description: 'Analyze forwarded message' },
            { command: '/learn', description: 'Get daily media literacy tip' },
            { command: '/quiz', description: 'Take a quick knowledge quiz' },
            { command: '/help', description: 'Show available commands' }
        ],
        supportedFormats: ['text', 'image', 'audio', 'video', 'document']
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DEMO_CONFIG;
} else if (typeof window !== 'undefined') {
    window.DEMO_CONFIG = DEMO_CONFIG;
}
