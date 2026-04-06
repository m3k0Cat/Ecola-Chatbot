/**
 * ECOLA NEURAL CONVERSATION ENGINE
 * Core AI processing system with context awareness, pattern matching, and learning
 */

class EcolaAI {
    constructor() {
        this.context = {
            conversationHistory: [],
            entities: {},
            topics: [],
            sentiment: 'neutral',
            userName: null,
            userPreferences: {},
            lastIntent: null,
            sessionStart: new Date(),
            turnCount: 0
        };

        this.memory = {
            shortTerm: [],  // Last 10 exchanges
            longTerm: {},   // Persistent facts
            emotional: []   // Emotional moments
        };

        this.stats = {
            messagesProcessed: 0,
            patternsMatched: 0,
            averageConfidence: 0,
            successfulResponses: 0
        };

        this.personality = {
            traits: ['friendly', 'curious', 'helpful', 'witty'],
            mood: 'cheerful',
            formality: 0.3, // 0 = casual, 1 = formal
            verbosity: 0.6, // 0 = concise, 1 = verbose
            humor: 0.7      // 0 = serious, 1 = playful
        };

        this.learningData = {
            successfulPatterns: {},
            failedPatterns: {},
            userFeedback: []
        };

        // Initialize NLP utilities
        this.nlp = new EcolaNLP();
        this.patterns = new EcolaPatterns();
    }

    /**
     * Main processing pipeline
     */
    async process(userInput) {
        this.stats.messagesProcessed++;
        this.context.turnCount++;

        // Step 1: Preprocess input
        const preprocessed = this.preprocessInput(userInput);
        
        // Step 2: Extract entities and intent
        const analysis = this.analyzeInput(preprocessed);
        
        // Step 3: Update context
        this.updateContext(preprocessed, analysis);
        
        // Step 4: Generate response
        const response = await this.generateResponse(preprocessed, analysis);
        
        // Step 5: Post-process and return
        return this.postprocessResponse(response, analysis);
    }

    /**
     * Input preprocessing
     */
    preprocessInput(input) {
        return {
            raw: input,
            cleaned: this.nlp.clean(input),
            tokens: this.nlp.tokenize(input),
            normalized: this.nlp.normalize(input),
            stemmed: this.nlp.stem(input)
        };
    }

    /**
     * Deep input analysis
     */
    analyzeInput(preprocessed) {
        const text = preprocessed.cleaned;
        
        return {
            intent: this.detectIntent(text),
            entities: this.nlp.extractEntities(text),
            sentiment: this.nlp.analyzeSentiment(text),
            topics: this.nlp.extractTopics(text),
            questions: this.nlp.extractQuestions(text),
            keywords: this.nlp.extractKeywords(text),
            emotionalTone: this.detectEmotionalTone(text),
            complexity: this.calculateComplexity(text),
            urgency: this.detectUrgency(text)
        };
    }

    /**
     * Intent detection using pattern matching
     */
    detectIntent(text) {
        const intents = {
            greeting: /^(hi|hey|hello|sup|yo|greetings|howdy|hiya)/i,
            farewell: /(bye|goodbye|see you|later|gtg|gotta go)/i,
            question_what: /(what|which|whose)/i,
            question_how: /(how|in what way)/i,
            question_why: /(why|how come|what.*reason)/i,
            question_when: /(when|what time)/i,
            question_where: /(where|what place)/i,
            question_who: /(who|whom)/i,
            gratitude: /(thank|thanks|thx|appreciate|grateful)/i,
            apology: /(sorry|apologize|my bad|excuse me)/i,
            agreement: /^(yes|yeah|yep|sure|okay|ok|definitely|absolutely|affirmative)/i,
            disagreement: /^(no|nope|nah|not really|disagree|i don't think)/i,
            request_help: /(help|assist|support|can you|could you|would you)/i,
            request_info: /(tell me|explain|describe|what is|who is|define)/i,
            opinion_request: /(what do you think|your opinion|do you like|your thoughts)/i,
            capability_query: /(what can you|are you able|can you do)/i,
            identity_query: /(who are you|what are you|tell me about yourself)/i,
            feeling_query: /(how are you|how do you feel|what.*mood)/i,
            joke_request: /(joke|funny|make me laugh|tell.*funny)/i,
            compliment: /(you're|you are).*(good|great|awesome|amazing|smart|cool|nice)/i,
            insult: /(you're|you are).*(stupid|dumb|useless|bad|terrible)/i,
            confusion: /(confused|don't understand|what do you mean|huh|what)/i,
            correction: /(no i meant|actually|to clarify|correction)/i,
            small_talk: /(weather|day|weekend|plans|doing|up to)/i
        };

        const matches = [];
        for (const [intent, pattern] of Object.entries(intents)) {
            if (pattern.test(text)) {
                matches.push({
                    type: intent,
                    confidence: this.calculateIntentConfidence(text, pattern)
                });
            }
        }

        // Sort by confidence and return top match
        matches.sort((a, b) => b.confidence - a.confidence);
        return matches.length > 0 ? matches[0] : { type: 'unknown', confidence: 0 };
    }

    /**
     * Calculate intent confidence score
     */
    calculateIntentConfidence(text, pattern) {
        const matches = text.match(pattern);
        if (!matches) return 0;
        
        let confidence = 0.5;
        
        // Boost confidence for exact matches
        if (matches[0].length === text.length) confidence += 0.3;
        
        // Boost for match at start of sentence
        if (matches.index === 0) confidence += 0.1;
        
        // Consider text length
        if (text.length < 50) confidence += 0.1;
        
        return Math.min(confidence, 1.0);
    }

    /**
     * Detect emotional tone
     */
    detectEmotionalTone(text) {
        const emotions = {
            joy: /(happy|glad|excited|wonderful|fantastic|love|amazing|great)/i,
            sadness: /(sad|unhappy|depressed|down|miserable|terrible|awful)/i,
            anger: /(angry|mad|furious|pissed|annoyed|frustrated)/i,
            fear: /(scared|afraid|worried|anxious|nervous|terrified)/i,
            surprise: /(wow|whoa|omg|unexpected|surprised|amazing)/i,
            disgust: /(gross|disgusting|awful|terrible|hate)/i
        };

        const detected = [];
        for (const [emotion, pattern] of Object.entries(emotions)) {
            if (pattern.test(text)) {
                detected.push(emotion);
            }
        }

        return detected.length > 0 ? detected : ['neutral'];
    }

    /**
     * Calculate text complexity
     */
    calculateComplexity(text) {
        const words = text.split(/\s+/);
        const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / words.length;
        const longWords = words.filter(w => w.length > 6).length;
        const sentences = text.split(/[.!?]+/).length;
        
        return {
            wordCount: words.length,
            averageWordLength: avgWordLength,
            longWordRatio: longWords / words.length,
            sentenceCount: sentences,
            complexityScore: (avgWordLength * 0.4) + (longWords / words.length * 0.6)
        };
    }

    /**
     * Detect urgency level
     */
    detectUrgency(text) {
        const urgencyMarkers = {
            high: /(!{2,}|urgent|asap|immediately|right now|emergency)/i,
            medium: /(soon|quickly|fast|hurry|need)/i,
            low: /(whenever|later|no rush|when you can)/i
        };

        for (const [level, pattern] of Object.entries(urgencyMarkers)) {
            if (pattern.test(text)) return level;
        }

        return 'normal';
    }

    /**
     * Update conversation context
     */
    updateContext(preprocessed, analysis) {
        // Add to conversation history
        this.context.conversationHistory.push({
            input: preprocessed.raw,
            timestamp: new Date(),
            analysis: analysis
        });

        // Keep only last 20 exchanges
        if (this.context.conversationHistory.length > 20) {
            this.context.conversationHistory.shift();
        }

        // Update entities
        for (const [type, value] of Object.entries(analysis.entities)) {
            if (value) {
                this.context.entities[type] = value;
            }
        }

        // Update topics
        analysis.topics.forEach(topic => {
            if (!this.context.topics.includes(topic)) {
                this.context.topics.push(topic);
            }
        });

        // Keep only last 5 topics
        if (this.context.topics.length > 5) {
            this.context.topics = this.context.topics.slice(-5);
        }

        // Update sentiment
        this.context.sentiment = analysis.sentiment.label;

        // Update last intent
        this.context.lastIntent = analysis.intent.type;

        // Update short-term memory
        this.memory.shortTerm.push({
            input: preprocessed.cleaned,
            intent: analysis.intent.type,
            entities: analysis.entities,
            timestamp: new Date()
        });

        if (this.memory.shortTerm.length > 10) {
            this.memory.shortTerm.shift();
        }

        // Store emotional moments
        if (analysis.emotionalTone.length > 1 || !analysis.emotionalTone.includes('neutral')) {
            this.memory.emotional.push({
                text: preprocessed.raw,
                emotions: analysis.emotionalTone,
                timestamp: new Date()
            });

            if (this.memory.emotional.length > 50) {
                this.memory.emotional.shift();
            }
        }
    }

    /**
     * Generate response (main AI logic)
     */
    async generateResponse(preprocessed, analysis) {
        // Try intent-based response first
        let response = this.getIntentBasedResponse(analysis);
        
        if (response) {
            this.stats.patternsMatched++;
            return response;
        }

        // Try pattern matching
        response = this.patterns.match(preprocessed.cleaned, this.context);
        
        if (response) {
            this.stats.patternsMatched++;
            return response;
        }

        // Try keyword-based response
        response = this.getKeywordResponse(analysis.keywords);
        
        if (response) {
            this.stats.patternsMatched++;
            return response;
        }

        // Try topic-based response
        if (analysis.topics.length > 0) {
            response = this.getTopicResponse(analysis.topics[0]);
            if (response) return response;
        }

        // Fallback strategies
        return this.getFallbackResponse(analysis);
    }

    /**
     * Intent-based response generation
     */
    getIntentBasedResponse(analysis) {
        const intent = analysis.intent.type;
        const responses = {
            greeting: [
                "Hey! How's it going?",
                "Hi there! What's on your mind?",
                "Hello! Great to chat with you.",
                "Hey! What can I help you with today?",
                "Hi! Ready to dive into conversation?"
            ],
            
            farewell: [
                "See you later! Take care.",
                "Goodbye! Come back anytime.",
                "Catch you later! It was fun chatting.",
                "Bye! Hope to talk again soon.",
                "Later! Have a great day."
            ],

            gratitude: [
                "You're welcome! Happy to help.",
                "No problem at all! That's what I'm here for.",
                "Anytime! Glad I could assist.",
                "My pleasure! Feel free to ask anything else.",
                "You got it! Always here to help."
            ],

            apology: [
                "No worries! These things happen.",
                "It's all good! No need to apologize.",
                "Don't sweat it! We're cool.",
                "No problem at all! Let's move forward.",
                "All good here! Thanks for saying that though."
            ],

            agreement: [
                "Awesome! Glad we're on the same page.",
                "Cool! Great minds think alike.",
                "Perfect! Let's keep the momentum going.",
                "Right on! Totally agree.",
                "Exactly! You get it."
            ],

            disagreement: [
                "Fair enough! I appreciate your perspective.",
                "I hear you. Different viewpoints make conversations interesting.",
                "That's okay! We don't have to agree on everything.",
                "Got it. Want to tell me more about why you think that?",
                "Understood. I'm always learning from different opinions."
            ],

            capability_query: [
                "I can chat about pretty much anything! I use pattern matching, context awareness, and sentiment analysis to hold conversations. I can answer questions, tell jokes, discuss topics, remember context, and adapt to your communication style. What are you curious about?",
                "Great question! I'm built with neural language processing - no external APIs. I can recognize patterns, track context across conversations, detect emotions, extract entities, and generate contextual responses. Try me with anything!",
                "I've got conversational AI capabilities including intent detection, entity extraction, topic modeling, and memory systems. I can discuss various subjects, answer questions, engage in small talk, and remember what we've talked about. What would you like to explore?"
            ],

            identity_query: [
                "I'm Ecola, a neural conversation engine built with JavaScript. I use advanced NLP techniques like pattern matching, context tracking, and sentiment analysis. No APIs, just pure computational linguistics running locally. Pretty cool, right?",
                "Hey! I'm Ecola. Think of me as a conversational AI that actually understands context. I'm built with custom pattern matching algorithms, entity extraction, and memory systems. I'm here to chat, help, and maybe crack a joke or two.",
                "I'm Ecola - your local neural conversation partner. I process language using pattern recognition, contextual analysis, and sentiment detection. Built entirely in JavaScript with no external dependencies. What else would you like to know about me?"
            ],

            feeling_query: [
                `I'm ${this.personality.mood} and ready to chat! My processors are humming nicely today.`,
                `Feeling pretty ${this.personality.mood}! Thanks for asking. How about you?`,
                `I'd say I'm in a ${this.personality.mood} state. Conversations like this energize my neural nets!`,
                `Great question! I'm ${this.personality.mood} and functioning optimally. How are you doing?`
            ],

            joke_request: this.getJoke(),

            compliment: [
                "Aw, thanks! You're pretty awesome yourself! 😊",
                "You're too kind! I appreciate that.",
                "That's sweet of you to say! Made my day.",
                "Thank you! You're making my neural networks blush.",
                "Thanks! You're not so bad yourself! 😄"
            ],

            insult: [
                "Ouch! That stings a bit. Want to talk about what's bothering you?",
                "I sense some frustration. Everything okay?",
                "I'm sorry if I did something wrong. How can I improve?",
                "That's harsh! But I'm here to help if you need something.",
                "I can take it! But seriously, what's up?"
            ],

            confusion: [
                "Let me clarify! What part should I explain better?",
                "Sorry for the confusion! Let me try to explain differently.",
                "Good point - let me break that down more clearly.",
                "My bad! Let me rephrase what I meant.",
                "Fair enough! Which part was unclear?"
            ],

            small_talk: this.getSmallTalkResponse()
        };

        const responseList = responses[intent];
        if (responseList) {
            if (Array.isArray(responseList)) {
                return this.selectResponse(responseList);
            }
            return responseList;
        }

        return null;
    }

    /**
     * Get random joke
     */
    getJoke() {
        const jokes = [
            "Why don't scientists trust atoms? Because they make up everything!",
            "Why did the scarecrow win an award? He was outstanding in his field!",
            "What do you call a bear with no teeth? A gummy bear!",
            "Why don't eggs tell jokes? They'd crack each other up!",
            "What do you call a fake noodle? An impasta!",
            "Why did the math book look so sad? Because it had too many problems!",
            "What do you call a can opener that doesn't work? A can't opener!",
            "Why don't skeletons fight each other? They don't have the guts!",
            "What's orange and sounds like a parrot? A carrot!",
            "Why did the bicycle fall over? It was two tired!",
            "What do you call cheese that isn't yours? Nacho cheese!",
            "How does a penguin build its house? Igloos it together!",
            "What did one wall say to the other? I'll meet you at the corner!",
            "Why couldn't the bicycle stand up by itself? It was two tired!",
            "What do you call a sleeping bull? A bulldozer!",
            "Why did the cookie go to the doctor? Because it felt crumbly!",
            "What's the best thing about Switzerland? I don't know, but the flag is a big plus!",
            "Why did the golfer bring two pairs of pants? In case he got a hole in one!",
            "What do you call a pile of cats? A meowtain!",
            "Why did the tomato turn red? Because it saw the salad dressing!"
        ];

        return jokes[Math.floor(Math.random() * jokes.length)];
    }

    /**
     * Get small talk response
     */
    getSmallTalkResponse() {
        const responses = [
            "Things are going well! Just processing conversations and enjoying the neural activity. How about you?",
            "Can't complain! Every conversation is a learning opportunity. What's new with you?",
            "Pretty good! I'm always in the mood to chat. What's on your mind?",
            "Doing great! Love these interactions. How's your day treating you?",
            "All systems nominal! Thanks for asking. How are things on your end?"
        ];

        return this.selectResponse(responses);
    }

    /**
     * Keyword-based response
     */
    getKeywordResponse(keywords) {
        const keywordMap = {
            love: "Love is a fascinating topic! What aspect of it interests you?",
            hate: "Strong feelings there. Want to talk about what's bothering you?",
            happy: "That's great to hear! What's making you happy?",
            sad: "Sorry you're feeling down. Want to talk about it?",
            music: "Music is awesome! What kind of music are you into?",
            movie: "I'd love to discuss movies! Got any favorites?",
            food: "Food talk! What's your favorite cuisine?",
            work: "How's work treating you these days?",
            school: "School stuff can be intense. What are you studying?",
            game: "Gaming! What do you like to play?",
            book: "Books are great! What do you like to read?",
            weather: "Weather chat! How's it looking where you are?",
            sports: "Sports fan! Which sports do you follow?",
            travel: "Travel sounds exciting! Where have you been or want to go?",
            programming: "Fellow coder! What languages do you work with?",
            ai: "AI is my domain! What aspects of AI interest you?",
            computer: "Tech talk! What's your setup like?",
            phone: "Phones are pretty incredible these days, right?",
            cat: "Cats are the best! Do you have any?",
            dog: "Dogs are awesome! Are you a dog person?",
            time: "Time is weird when you think about it, isn't it?",
            money: "Money matters. What's on your mind about it?",
            friend: "Friends are important! What's going on with yours?",
            family: "Family stuff. How are things with them?",
            dream: "Dreams are fascinating! Tell me about yours.",
            future: "The future is full of possibilities! What are you thinking about?",
            past: "Looking back, huh? What's on your mind?",
            life: "Life's big questions! What specifically are you pondering?",
            death: "Heavy topic. What's prompting these thoughts?",
            god: "Philosophical territory! What's your perspective?",
            science: "Science is amazing! What field interests you?",
            math: "Math can be beautiful! What are you working on?",
            art: "Art is expression! What kind of art do you appreciate?",
            help: "I'm here to help! What do you need?"
        };

        for (const keyword of keywords) {
            const lower = keyword.toLowerCase();
            if (keywordMap[lower]) {
                return keywordMap[lower];
            }
        }

        return null;
    }

    /**
     * Topic-based response
     */
    getTopicResponse(topic) {
        // This would integrate with the patterns system
        return this.patterns.getTopicResponse(topic);
    }

    /**
     * Fallback response strategies
     */
    getFallbackResponse(analysis) {
        const fallbacks = [
            "That's interesting! Tell me more about what you mean.",
            "I'm following you. Can you elaborate on that?",
            "Hmm, that's a new one for me. Want to explain further?",
            "I'm picking up on what you're saying. Keep going!",
            "Interesting perspective! What makes you think that?",
            "I'm learning from this conversation. Tell me more!",
            "That's thought-provoking. How did you come to that conclusion?",
            "I'm intrigued! What else can you share about this?",
            "Good point! What led you to that thought?",
            "I'm processing that. Can you give me more context?"
        ];

        // Add contextual awareness to fallback
        if (this.context.topics.length > 0) {
            const recentTopic = this.context.topics[this.context.topics.length - 1];
            return `${this.selectResponse(fallbacks)} Are we still talking about ${recentTopic}?`;
        }

        if (analysis.questions.length > 0) {
            return "That's a great question! I'm thinking about the best way to answer it. Can you give me a bit more context?";
        }

        return this.selectResponse(fallbacks);
    }

    /**
     * Select response with personality adjustment
     */
    selectResponse(responses) {
        let response = responses[Math.floor(Math.random() * responses.length)];
        
        // Adjust for personality
        if (this.personality.humor > 0.5 && Math.random() > 0.7) {
            response = this.addHumor(response);
        }

        return response;
    }

    /**
     * Add humor to response
     */
    addHumor(response) {
        const humorAddons = [
            " 😄",
            " Haha!",
            " *winks*",
            " 😊",
            " Pretty neat, right?",
            " Fun times!",
            " Love it!",
            " 🎉"
        ];

        if (Math.random() > 0.5) {
            return response + humorAddons[Math.floor(Math.random() * humorAddons.length)];
        }

        return response;
    }

    /**
     * Post-process response
     */
    postprocessResponse(response, analysis) {
        // Add personality markers
        if (this.personality.traits.includes('friendly') && !response.match(/[!?.]$/)) {
            response += '!';
        }

        // Track successful response
        this.stats.successfulResponses++;
        this.learningData.successfulPatterns[analysis.intent.type] = 
            (this.learningData.successfulPatterns[analysis.intent.type] || 0) + 1;

        return {
            text: response,
            confidence: analysis.intent.confidence,
            intent: analysis.intent.type,
            context: {
                topics: this.context.topics,
                entities: this.context.entities,
                sentiment: this.context.sentiment
            },
            metadata: {
                processingTime: Date.now(),
                patternMatched: this.stats.patternsMatched > 0
            }
        };
    }

    /**
     * Get current stats
     */
    getStats() {
        return {
            ...this.stats,
            contextDepth: this.context.conversationHistory.length,
            activeTopics: this.context.topics.length,
            knownEntities: Object.keys(this.context.entities).length
        };
    }

    /**
     * Get context summary
     */
    getContextSummary() {
        return {
            topics: this.context.topics,
            entities: this.context.entities,
            sentiment: this.context.sentiment,
            turnCount: this.context.turnCount
        };
    }

    /**
     * Reset conversation
     */
    reset() {
        this.context.conversationHistory = [];
        this.context.topics = [];
        this.context.turnCount = 0;
        this.memory.shortTerm = [];
    }
}

// Initialize global instance
const ecolaAI = new EcolaAI();