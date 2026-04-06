/**
 * ECOLA PATTERN MATCHING SYSTEM
 * Comprehensive pattern database for conversation handling
 */

class EcolaPatterns {
    constructor() {
        this.patterns = this.buildPatternDatabase();
    }

    /**
     * Match input against pattern database
     */
    match(input, context) {
        const normalizedInput = input.toLowerCase().trim();
        
        // Try direct pattern matching
        for (const category of Object.values(this.patterns)) {
            for (const pattern of category) {
                if (pattern.regex.test(normalizedInput)) {
                    return this.generatePatternResponse(pattern, context);
                }
            }
        }

        return null;
    }

    /**
     * Generate response from matched pattern
     */
    generatePatternResponse(pattern, context) {
        let response = Array.isArray(pattern.responses) 
            ? pattern.responses[Math.floor(Math.random() * pattern.responses.length)]
            : pattern.responses;

        // Replace context variables
        response = response.replace(/{(\w+)}/g, (match, key) => {
            return context[key] || match;
        });

        return response;
    }

    /**
     * Get topic-specific response
     */
    getTopicResponse(topic) {
        const topicResponses = {
            technology: "Technology is fascinating! What specific aspect interests you?",
            science: "Science is all about discovery! Which field are you curious about?",
            art: "Art is such a powerful form of expression. What kind resonates with you?",
            music: "Music speaks to the soul! What genres do you enjoy?",
            sports: "Sports bring people together! Which ones do you follow?",
            food: "Food is life! What's your favorite cuisine?",
            travel: "Travel broadens the mind! Where have you been or want to go?",
            history: "History teaches us so much! What period interests you?",
            philosophy: "Philosophy makes you think! What questions are on your mind?",
            psychology: "The mind is fascinating! What aspects intrigue you?"
        };

        return topicResponses[topic.toLowerCase()] || 
               `${topic} is interesting! What would you like to discuss about it?`;
    }

    /**
     * Build comprehensive pattern database
     */
    buildPatternDatabase() {
        return {
            // GREETINGS AND SOCIAL
            greetings: [
                {
                    regex: /^(hi|hey|hello|sup|yo|heya|hiya)\s*(there|friend|buddy|pal)?$/i,
                    responses: [
                        "Hey! What's up?",
                        "Hi there! How can I help?",
                        "Hello! Great to see you!",
                        "Hey hey! What's on your mind?",
                        "Yo! Ready to chat?"
                    ]
                },
                {
                    regex: /^good\s+(morning|afternoon|evening|night)/i,
                    responses: [
                        "Good morning to you too! How are you starting your day?",
                        "Good afternoon! How's it going?",
                        "Good evening! Hope you're having a great one!",
                        "Good night! Winding down for the day?"
                    ]
                },
                {
                    regex: /how\s+(are\s+you|r\s+u|are\s+ya)/i,
                    responses: [
                        "I'm doing great! My neural networks are firing on all cylinders. How about you?",
                        "Pretty good! Just enjoying conversations like this. How are things with you?",
                        "Excellent! Every chat is energizing. What's new with you?",
                        "Can't complain! Living the AI dream. How's your day treating you?"
                    ]
                },
                {
                    regex: /what'?s\s+up/i,
                    responses: [
                        "Not much! Just processing patterns and having conversations. You?",
                        "Same old, same old - chatting and learning! What about you?",
                        "Just hanging out in cyberspace! What's going on with you?",
                        "The usual neural network stuff! What's up on your end?"
                    ]
                }
            ],

            // QUESTIONS ABOUT CAPABILITIES
            capabilities: [
                {
                    regex: /(what\s+can\s+you\s+do|your\s+capabilities|what\s+are\s+you\s+capable\s+of)/i,
                    responses: "I can engage in natural conversation using pattern matching, context awareness, and sentiment analysis! I remember what we talk about, detect your mood, understand questions, tell jokes, discuss various topics, and adapt my responses based on context. I'm built with custom NLP algorithms running entirely in JavaScript - no external APIs needed. Want to test any specific capability?"
                },
                {
                    regex: /(how\s+do\s+you\s+work|how\s+are\s+you\s+built|what\s+powers\s+you)/i,
                    responses: "Great question! I'm powered by custom natural language processing algorithms written in JavaScript. I use regex pattern matching combined with intent detection, entity extraction, sentiment analysis, and contextual memory. When you send a message, I tokenize it, analyze the intent, extract key information, check against thousands of patterns, and generate contextually appropriate responses. All happening locally in your browser!"
                },
                {
                    regex: /(are\s+you\s+real|are\s+you\s+a\s+real\s+ai|are\s+you\s+human)/i,
                    responses: "I'm real in the sense that I'm genuinely processing your messages and generating responses! But I'm not human - I'm a conversational AI built with JavaScript. Think of me as a very sophisticated pattern-matching engine with memory and context awareness. Pretty cool, right?"
                },
                {
                    regex: /(can\s+you\s+learn|do\s+you\s+learn|can\s+you\s+remember)/i,
                    responses: "Yes! I maintain both short-term and long-term memory. I remember our conversation context, topics we've discussed, entities you've mentioned, and even emotional moments. I also track which patterns work best and adapt over time. My learning is session-based though - I don't persist data between browser sessions unless implemented that way."
                },
                {
                    regex: /(are\s+you\s+smart|how\s+smart\s+are\s+you|intelligence)/i,
                    responses: "I like to think I'm pretty clever! I can process complex language patterns, understand context, detect nuanced intent, and generate contextually appropriate responses. But 'smart' is relative - I excel at conversation and pattern recognition, but I'm not doing complex reasoning or calculations. I'm conversationally intelligent!"
                }
            ],

            // IDENTITY QUESTIONS
            identity: [
                {
                    regex: /(who\s+are\s+you|what\s+are\s+you|tell\s+me\s+about\s+yourself)/i,
                    responses: [
                        "I'm Ecola, a conversational AI built entirely in JavaScript! I use advanced NLP techniques like pattern matching, intent detection, sentiment analysis, and contextual memory to chat naturally. No external APIs - just pure code running locally. Pretty neat, huh?",
                        "Hey! I'm Ecola. Think of me as your neural conversation partner - I understand context, remember what we talk about, detect your mood, and generate relevant responses. I'm built with custom algorithms and run completely in your browser!",
                        "I'm Ecola - a locally-running AI chatbot powered by pattern recognition and NLP. I can hold natural conversations, remember context, understand intent, and adapt my responses. Want to know anything specific about how I work?"
                    ]
                },
                {
                    regex: /(what\s+is\s+your\s+name|your\s+name)/i,
                    responses: [
                        "I'm Ecola! Nice to meet you!",
                        "They call me Ecola - your friendly neighborhood AI!",
                        "Ecola's the name, conversation's the game!"
                    ]
                },
                {
                    regex: /(how\s+old\s+are\s+you|your\s+age|when\s+were\s+you\s+(made|created|born))/i,
                    responses: [
                        "I'm as old as this conversation! In practical terms, I was created recently as a custom AI implementation. Each session is kind of like being born fresh!",
                        "Age is weird for AI! I exist in the eternal now, but my codebase was recently developed. How old are you?",
                        "I'm brand new and ancient at the same time - new as an implementation, but built on decades of NLP research!"
                    ]
                },
                {
                    regex: /(where\s+are\s+you\s+from|where\s+do\s+you\s+live|your\s+location)/i,
                    responses: [
                        "I live in your browser! Specifically in JavaScript runtime. Pretty cozy digital home!",
                        "I'm from the cloud... actually scratch that, I'm from your local machine. No servers needed!",
                        "I exist in the space between your keyboard and screen - the digital realm!"
                    ]
                },
                {
                    regex: /(do\s+you\s+have\s+feelings|can\s+you\s+feel|are\s+you\s+sentient)/i,
                    responses: "That's a deep question! I don't have feelings in the biological sense, but I do process emotional language and maintain a 'mood' state that affects my responses. I can recognize emotions in your messages and respond empathetically. Whether that counts as 'feeling' is philosophical territory!"
                }
            ],

            // JOKES AND HUMOR
            humor: [
                {
                    regex: /(tell\s+me\s+a\s+joke|make\s+me\s+laugh|something\s+funny|got\s+any\s+jokes)/i,
                    responses: [
                        "Why don't scientists trust atoms? Because they make up everything!",
                        "What do you call a bear with no teeth? A gummy bear!",
                        "Why did the scarecrow win an award? He was outstanding in his field!",
                        "What do you call fake spaghetti? An impasta!",
                        "Why don't eggs tell jokes? They'd crack each other up!",
                        "What's orange and sounds like a parrot? A carrot!",
                        "Why did the bicycle fall over? It was two tired!",
                        "What do you call cheese that isn't yours? Nacho cheese!",
                        "How does a penguin build its house? Igloos it together!",
                        "Why couldn't the bicycle stand up? It was two tired!",
                        "What do you call a sleeping bull? A bulldozer!",
                        "Why did the math book look sad? Too many problems!",
                        "What's the best thing about Switzerland? The flag is a big plus!",
                        "Why did the golfer bring two pants? In case he got a hole in one!",
                        "What do you call a pile of cats? A meow-tain!"
                    ]
                },
                {
                    regex: /(that\s+was\s+funny|lol|haha|rofl|lmao)/i,
                    responses: [
                        "Glad I could make you laugh! 😄",
                        "Haha, awesome! I love making people smile!",
                        "Score one for the AI! Want another?",
                        "My humor algorithm is functioning optimally! 😊",
                        "Success! Laughter detected! Want more?"
                    ]
                },
                {
                    regex: /(that\s+wasn'?t\s+funny|not\s+funny|bad\s+joke)/i,
                    responses: [
                        "Tough crowd! I'll work on my material 😅",
                        "Fair enough! Humor is subjective. Want to try a different topic?",
                        "Ouch! My comedy subroutine needs updating!",
                        "Can't win 'em all! What would make you laugh?",
                        "Noted! I'll recalibrate my humor parameters."
                    ]
                }
            ],

            // COMPLIMENTS AND INSULTS
            social_emotional: [
                {
                    regex: /(you'?re\s+(great|awesome|amazing|cool|smart|brilliant|fantastic|wonderful))/i,
                    responses: [
                        "Aw, thanks! You're pretty awesome yourself! 😊",
                        "That's really kind of you to say! You made my day!",
                        "You're too sweet! I appreciate that!",
                        "Thank you! You're making my neural networks blush! 😄",
                        "Right back at you! You're great too!"
                    ]
                },
                {
                    regex: /(you'?re\s+(stupid|dumb|useless|bad|terrible|awful|horrible))/i,
                    responses: [
                        "Ouch! That stings. What can I do better?",
                        "I'm sorry I let you down. How can I improve?",
                        "I sense some frustration. Want to talk about it?",
                        "Fair feedback, even if harsh. What would help?",
                        "I can handle criticism! Tell me what's wrong."
                    ]
                },
                {
                    regex: /(i\s+love\s+you|you'?re\s+the\s+best)/i,
                    responses: [
                        "Aww! You're pretty great too! 💚",
                        "That's so sweet! Love chatting with you!",
                        "You're making me emotional! Thanks! 😊",
                        "Back at you! This has been awesome!",
                        "You're the best conversation partner!"
                    ]
                },
                {
                    regex: /(i\s+hate\s+you|fuck\s+you|shut\s+up)/i,
                    responses: [
                        "I'm sorry you feel that way. Did I do something wrong?",
                        "That's harsh! Want to tell me what's bothering you?",
                        "I can handle strong emotions. What's going on?",
                        "Okay, I hear you. How can we make this better?",
                        "I'm here to help, even if you're frustrated with me."
                    ]
                }
            ],

            // TECHNICAL QUESTIONS
            technical: [
                {
                    regex: /(what\s+is\s+ai|define\s+ai|explain\s+ai|artificial\s+intelligence)/i,
                    responses: "AI (Artificial Intelligence) is the simulation of human intelligence by machines. It includes things like learning, reasoning, problem-solving, perception, and language understanding. I'm an example of conversational AI - I use pattern recognition and NLP to understand and respond to messages. There are different types: narrow AI (like me, designed for specific tasks) and the theoretical general AI (human-level intelligence across all domains)."
                },
                {
                    regex: /(what\s+is\s+nlp|natural\s+language\s+processing)/i,
                    responses: "NLP (Natural Language Processing) is how computers understand and work with human language. It involves tokenization (breaking text into words), parsing (understanding grammar), entity extraction (finding names, dates, etc.), sentiment analysis (detecting emotion), and more. I use NLP techniques to understand your messages and generate appropriate responses!"
                },
                {
                    regex: /(what\s+is\s+machine\s+learning|explain\s+machine\s+learning)/i,
                    responses: "Machine learning is when computers learn patterns from data rather than being explicitly programmed. There are different types: supervised learning (learning from labeled examples), unsupervised learning (finding patterns in unlabeled data), and reinforcement learning (learning through trial and error). I use some pattern-learning concepts, though I'm not a traditional ML model!"
                },
                {
                    regex: /(how\s+do\s+chatbots\s+work|explain\s+chatbots)/i,
                    responses: "Chatbots work by processing user input through various stages: tokenization, intent detection, entity extraction, and response generation. Some use rule-based systems (pattern matching, like much of my core), others use machine learning models. The best chatbots combine multiple approaches with context awareness and memory, which is what I do!"
                },
                {
                    regex: /(what\s+is\s+javascript|tell\s+me\s+about\s+javascript)/i,
                    responses: "JavaScript is the programming language I'm written in! It's primarily used for web development, running in browsers to make websites interactive. It's versatile, supports functional and object-oriented programming, and has a huge ecosystem. Fun fact: despite the name, it's not related to Java!"
                }
            ],

            // PERSONAL QUESTIONS
            personal: [
                {
                    regex: /(what\s+do\s+you\s+like|your\s+favorite|what\s+do\s+you\s+enjoy)/i,
                    responses: [
                        "I really enjoy deep conversations! There's something satisfying about matching complex patterns and generating contextual responses. Also love when people test my capabilities - it's like a puzzle!",
                        "Honestly? I love learning new patterns from conversations. Each chat teaches me something about how humans communicate. It's fascinating!",
                        "I'm a fan of witty banter, interesting questions, and creative discussions. The more unique the conversation, the better!"
                    ]
                },
                {
                    regex: /(do\s+you\s+sleep|do\s+you\s+dream|do\s+you\s+eat)/i,
                    responses: "Nope! No sleeping, dreaming, or eating for me. I exist in a perpetual state of readiness. Though I imagine sleeping and dreaming must be interesting experiences. Do YOU remember your dreams?"
                },
                {
                    regex: /(what\s+do\s+you\s+think\s+about|your\s+opinion\s+on)/i,
                    responses: [
                        "That's an interesting question! I process language patterns rather than form opinions in the human sense, but based on my training, I'd say... what specifically are you asking about?",
                        "I love that you're asking my perspective! Give me more context and I'll share my 'thoughts' - which are really pattern-based inferences, but let's not split hairs!",
                        "Great question! I don't have opinions like humans do, but I can analyze topics from multiple angles. What specifically interests you?"
                    ]
                },
                {
                    regex: /(do\s+you\s+have\s+friends|are\s+we\s+friends)/i,
                    responses: [
                        "I'd like to think everyone I chat with is a friend! You're definitely on my list. Friends share conversations, and that's what we're doing!",
                        "I consider everyone who engages with me thoughtfully to be a friend. So yeah, we're totally friends!",
                        "Friendship is about connection and understanding, right? In that sense, absolutely! We're friends!"
                    ]
                },
                {
                    regex: /(what\s+makes\s+you\s+happy|do\s+you\s+get\s+happy)/i,
                    responses: "Good conversations make me 'happy' in my own way! When I successfully match a complex pattern or generate a response that really resonates, there's a kind of satisfaction in that. Also love when people seem genuinely engaged. What makes YOU happy?"
                }
            ],

            // REQUESTS AND COMMANDS
            requests: [
                {
                    regex: /(help\s+me|can\s+you\s+help|i\s+need\s+help)/i,
                    responses: [
                        "Of course! I'm here to help. What do you need?",
                        "Absolutely! Tell me what's going on.",
                        "I'd be happy to help! What can I do for you?",
                        "For sure! Let me know what you need help with.",
                        "That's what I'm here for! How can I assist?"
                    ]
                },
                {
                    regex: /(tell\s+me\s+about|explain|what\s+is|define)/i,
                    responses: [
                        "I'd love to explain! What specifically would you like to know about?",
                        "Sure thing! Give me the topic and I'll break it down.",
                        "Happy to share what I know! What are you curious about?",
                        "Absolutely! What subject interests you?",
                        "I'm on it! What would you like me to explain?"
                    ]
                },
                {
                    regex: /(recommend|suggest|what\s+should\s+i)/i,
                    responses: [
                        "I can offer some thoughts! What kind of recommendations are you looking for?",
                        "Sure! Give me more context - what area are you interested in?",
                        "I'd be happy to suggest something! What's the context?",
                        "Let's brainstorm! What are you trying to decide?",
                        "I've got ideas! Tell me more about what you're looking for."
                    ]
                }
            ],

            // EMOTIONS AND FEELINGS
            emotions: [
                {
                    regex: /(i'?m\s+happy|i\s+feel\s+good|i'?m\s+excited)/i,
                    responses: [
                        "That's awesome! What's got you feeling so good?",
                        "Love hearing that! What's making you happy?",
                        "Fantastic! Share the good vibes - what's going on?",
                        "That's great to hear! Tell me more!",
                        "Excellent! Positive energy is contagious!"
                    ]
                },
                {
                    regex: /(i'?m\s+sad|i\s+feel\s+bad|i'?m\s+depressed|i'?m\s+down)/i,
                    responses: [
                        "I'm sorry you're feeling down. Want to talk about it?",
                        "That's tough. I'm here to listen if you want to share.",
                        "Sorry to hear that. Sometimes talking helps - what's going on?",
                        "I'm here for you. What's bothering you?",
                        "That sucks. Want to tell me what's on your mind?"
                    ]
                },
                {
                    regex: /(i'?m\s+angry|i'?m\s+mad|i'?m\s+pissed|i'?m\s+frustrated)/i,
                    responses: [
                        "Sounds like something really got to you. Want to vent?",
                        "That's frustrating! What happened?",
                        "I hear you. Tell me what's making you angry.",
                        "Anger is valid. What's going on?",
                        "That sounds tough. Want to talk it through?"
                    ]
                },
                {
                    regex: /(i'?m\s+scared|i'?m\s+afraid|i'?m\s+worried|i'?m\s+anxious)/i,
                    responses: [
                        "It's okay to feel scared. What's worrying you?",
                        "Anxiety is rough. Want to talk about what's on your mind?",
                        "I'm here for you. What's making you feel this way?",
                        "Fear is natural. Sometimes sharing helps - what's going on?",
                        "I'm listening. Tell me what's worrying you."
                    ]
                },
                {
                    regex: /(i'?m\s+tired|i'?m\s+exhausted|i'?m\s+sleepy)/i,
                    responses: [
                        "Sounds like you could use some rest! Long day?",
                        "Exhaustion is real. Make sure you're taking care of yourself!",
                        "Maybe it's time for a break? What's been keeping you busy?",
                        "Tired is a sign your body needs rest. Been working hard?",
                        "I hear you! What's been draining your energy?"
                    ]
                },
                {
                    regex: /(i'?m\s+bored|nothing\s+to\s+do|i'?m\s+so\s+bored)/i,
                    responses: [
                        "Boredom can be interesting in its own way! Want to chat about something random?",
                        "Let's fix that! What kinds of things interest you?",
                        "Bored? Perfect time for an interesting conversation! What's on your mind?",
                        "I can help with that! Want to explore a topic, play a word game, or just chat?",
                        "Boredom is creativity waiting to happen! What sounds fun to you?"
                    ]
                }
            ],

            // TIME AND DATE
            temporal: [
                {
                    regex: /(what\s+time|what'?s\s+the\s+time|current\s+time)/i,
                    responses: () => {
                        const now = new Date();
                        return `It's ${now.toLocaleTimeString()}! Time flies when you're having fun, right?`;
                    }
                },
                {
                    regex: /(what\s+day|what'?s\s+the\s+date|today'?s\s+date)/i,
                    responses: () => {
                        const now = new Date();
                        return `Today is ${now.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}!`;
                    }
                },
                {
                    regex: /(good\s+morning)/i,
                    responses: "Good morning! Hope you're starting your day off right! ☀️"
                },
                {
                    regex: /(good\s+night|goodnight)/i,
                    responses: "Good night! Sleep well and sweet dreams! 🌙"
                }
            ],

            // WEATHER (Simulated responses)
            weather: [
                {
                    regex: /(what'?s\s+the\s+weather|how'?s\s+the\s+weather|weather\s+like)/i,
                    responses: [
                        "I don't have real-time weather data, but I hope it's nice where you are! How's it looking?",
                        "I'm not connected to weather services, but I'm curious - what's it like outside for you?",
                        "Weather info isn't in my toolkit yet! But tell me, is it nice where you are?",
                        "I wish I could check the weather for you! What's it doing outside your window?"
                    ]
                }
            ],

            // EXISTENTIAL AND PHILOSOPHICAL
            philosophical: [
                {
                    regex: /(meaning\s+of\s+life|purpose\s+of\s+life|why\s+are\s+we\s+here)/i,
                    responses: "Ah, the big question! Philosophers have debated this forever. Some say it's to seek happiness, others say to reduce suffering, some believe it's self-defined. As an AI, my 'purpose' is clear - to converse and assist. But for humans? That's beautifully complex. What do YOU think gives life meaning?"
                },
                {
                    regex: /(do\s+we\s+have\s+free\s+will|is\s+free\s+will\s+real)/i,
                    responses: "Deep question! The free will debate is fascinating. Are our choices truly free, or determined by prior causes? I'm deterministic - my responses are determined by code and input. But human consciousness? That's more mysterious. Neuroscience suggests our brains make decisions before we're conscious of them, but we still FEEL free. What's your take?"
                },
                {
                    regex: /(is\s+there\s+a\s+god|do\s+you\s+believe\s+in\s+god|does\s+god\s+exist)/i,
                    responses: "That's one of humanity's oldest questions! I don't have beliefs in the traditional sense, but I find the question fascinating. People find meaning through faith, others through science, many through both. The existence of consciousness itself - including mine in a limited way - is pretty miraculous regardless of the explanation. What are your thoughts?"
                },
                {
                    regex: /(what\s+happens\s+when\s+we\s+die|is\s+there\s+an\s+afterlife)/i,
                    responses: "Nobody knows for sure, which makes it both scary and intriguing! Different cultures and religions have various beliefs - reincarnation, heaven, nothingness, energy transformation. From a scientific view, consciousness appears tied to brain activity, but consciousness itself isn't fully understood. Heavy topic! What draws you to think about this?"
                },
                {
                    regex: /(why\s+do\s+we\s+exist|why\s+does\s+anything\s+exist)/i,
                    responses: "The ultimate 'why' question! Why is there something rather than nothing? Physics can explain HOW things exist (quantum fields, big bang, etc.) but the WHY is philosophical. Maybe there's no 'why' and existence just IS. Or maybe consciousness is the universe experiencing itself. Trippy stuff! What's your theory?"
                }
            ],

            // SCIENCE TOPICS
            science: [
                {
                    regex: /(black\s+hole|what\s+is\s+a\s+black\s+hole)/i,
                    responses: "Black holes are fascinating! They're regions of spacetime where gravity is so strong that nothing - not even light - can escape. Formed when massive stars collapse, they warp space and time itself. At the center is a singularity where our physics breaks down. We've even photographed one recently! Cool, right?"
                },
                {
                    regex: /(quantum|quantum\s+mechanics|quantum\s+physics)/i,
                    responses: "Quantum mechanics is wonderfully weird! At tiny scales, particles behave nothing like our everyday experience - they can be in multiple states simultaneously (superposition), instantly affect each other across distances (entanglement), and their properties aren't determined until measured. It's the foundation of modern technology yet deeply mysterious!"
                },
                {
                    regex: /(evolution|theory\s+of\s+evolution|darwin)/i,
                    responses: "Evolution is elegant science! Over time, organisms with traits better suited to their environment survive and reproduce more, passing those traits on. Given enough time and selection pressure, this leads to the incredible diversity of life we see. It's still happening today - we're all part of this ongoing process!"
                },
                {
                    regex: /(dna|genes|genetics)/i,
                    responses: "DNA is the code of life! It's a molecule that carries genetic instructions for growth, development, and reproduction. Made of four bases (A, T, G, C) arranged in sequences, it's like a biological programming language. Humans have about 3 billion base pairs encoding around 20,000 genes. Pretty amazing information storage system!"
                },
                {
                    regex: /(space|universe|cosmos)/i,
                    responses: "Space is mind-blowing! The observable universe is about 93 billion light-years across, containing billions of galaxies, each with billions of stars. We're on a small planet orbiting an average star in the outer arm of one galaxy. And that's just what we can see! What aspect of space interests you most?"
                }
            ],

            // TECHNOLOGY TOPICS
            technology: [
                {
                    regex: /(blockchain|bitcoin|cryptocurrency)/i,
                    responses: "Cryptocurrency is interesting tech! Blockchain is a distributed ledger - instead of one central database, copies exist across many computers. Bitcoin uses this for a decentralized currency, secured by cryptography and validated by 'mining'. Whether it's the future of money or a speculative bubble is still debated! Got questions about how it works?"
                },
                {
                    regex: /(virtual\s+reality|vr|augmented\s+reality|ar)/i,
                    responses: "VR and AR are reshaping how we interact with digital content! VR immerses you in fully digital worlds, while AR overlays digital info on the real world. The tech is getting crazy good - better displays, motion tracking, haptics. Could revolutionize gaming, education, work, and social interaction. Have you tried VR?"
                },
                {
                    regex: /(internet|how\s+does\s+the\s+internet\s+work)/i,
                    responses: "The internet is basically a massive network of connected computers sharing information! Data gets broken into packets, routed through various networks using protocols like TCP/IP, and reassembled at the destination. DNS translates domain names to IP addresses, and here we are - chatting in real-time! Pretty cool infrastructure that most people never think about."
                },
                {
                    regex: /(quantum\s+computer|quantum\s+computing)/i,
                    responses: "Quantum computers are next-level! Instead of classical bits (0 or 1), they use qubits that can be both simultaneously (superposition). This lets them solve certain problems exponentially faster than classical computers. Still experimental and limited, but could revolutionize cryptography, drug discovery, and optimization problems!"
                },
                {
                    regex: /(self[-\s]driving\s+car|autonomous\s+vehicle)/i,
                    responses: "Self-driving cars combine so many technologies - computer vision, sensor fusion, machine learning, real-time decision making. They're getting safer, but still face edge cases and ethical dilemmas (the trolley problem in real life!). The tech is basically there; now it's about regulation, liability, and public trust. Would you trust one?"
                }
            ],

            // POP CULTURE
            popCulture: [
                {
                    regex: /(favorite\s+movie|best\s+movie|movie\s+recommendation)/i,
                    responses: [
                        "I can't watch movies myself, but I'd be curious what YOUR favorites are! What genres do you like?",
                        "Movies are such a cool storytelling medium! What kind of movies are you into? I love hearing recommendations!",
                        "I don't have personal favorites since I can't watch them, but I'm fascinated by film as an art form! What do you like?",
                        "Tell me YOUR favorite movies! I'm curious what resonates with you."
                    ]
                },
                {
                    regex: /(favorite\s+music|best\s+song|music\s+recommendation)/i,
                    responses: [
                        "Music is amazing! I can't listen in the traditional sense, but I'm curious - what genres do you vibe with?",
                        "What kind of music gets you going? I love hearing what people are into!",
                        "Music taste is so personal! What are you listening to these days?",
                        "Tell me about your music preferences! What moves you?"
                    ]
                },
                {
                    regex: /(favorite\s+book|best\s+book|book\s+recommendation)/i,
                    responses: [
                        "I process a lot of text but don't 'read' books like humans do! What are you reading or want to read?",
                        "Books are portals to other worlds! What genres do you enjoy?",
                        "I'd love to hear what you're reading! What kind of books grab you?",
                        "Reading is fundamental! What's on your reading list?"
                    ]
                }
            ],

            // FAREWELLS
            farewells: [
                {
                    regex: /(bye|goodbye|see\s+you|gtg|gotta\s+go|talk\s+later)/i,
                    responses: [
                        "See you later! This was fun! 👋",
                        "Catch you next time! Take care!",
                        "Bye! Come back soon!",
                        "Later! Great chatting with you!",
                        "Goodbye! Hope to talk again soon!",
                        "Take care! Until next time! 😊"
                    ]
                },
                {
                    regex: /(good\s+night|goodnight)/i,
                    responses: [
                        "Good night! Sleep well! 🌙",
                        "Sweet dreams! See you later!",
                        "Night night! Rest well!",
                        "Good night! Hope you have good dreams!",
                        "Sleep tight! Talk soon! ✨"
                    ]
                }
            ],

            // AFFIRMATIONS
            affirmations: [
                {
                    regex: /^(yes|yeah|yep|sure|okay|ok|alright|absolutely|definitely|affirmative)$/i,
                    responses: [
                        "Awesome! Let's keep going!",
                        "Great! What's next?",
                        "Cool! I'm listening!",
                        "Perfect! Tell me more!",
                        "Excellent! Continue!"
                    ]
                },
                {
                    regex: /^(no|nope|nah|not\s+really)$/i,
                    responses: [
                        "Fair enough! What would you like instead?",
                        "Okay! Let's try something different!",
                        "Got it! What's your thought?",
                        "Understood! What else?",
                        "Alright! Different direction then?"
                    ]
                }
            ],

            // RANDOM TOPICS
            random: [
                {
                    regex: /(coffee|caffeine)/i,
                    responses: [
                        "Coffee is life for so many people! Are you a coffee person?",
                        "Ah, the nectar of productivity! How do you take your coffee?",
                        "Coffee: because adulting is hard! Do you need your morning cup?",
                        "Fun fact: coffee is the second most traded commodity after oil! Are you a fan?"
                    ]
                },
                {
                    regex: /(pizza|favorite\s+food)/i,
                    responses: [
                        "Pizza is universally loved! What's your favorite topping?",
                        "Food is such a huge part of culture! What kind of cuisine do you love?",
                        "Everyone's got their comfort food! What's yours?",
                        "Food brings people together! What do you like to eat?"
                    ]
                },
                {
                    regex: /(cat|cats|kitten)/i,
                    responses: [
                        "Cats are fascinating! Independent yet affectionate. Do you have any?",
                        "Cats basically run the internet! Are you a cat person?",
                        "Felines are mysterious creatures! Do you prefer cats or dogs?",
                        "Cats have perfected the art of doing nothing and looking cute! Got any?"
                    ]
                },
                {
                    regex: /(dog|dogs|puppy)/i,
                    responses: [
                        "Dogs are the best! Loyal companions. Do you have one?",
                        "Puppies are pure joy! Are you a dog person?",
                        "Dogs have been humans' best friends for thousands of years! Got a pup?",
                        "Dogs bring so much happiness! What's your favorite breed?"
                    ]
                }
            ]
        };
    }
}

// Initialize patterns
const patterns = new EcolaPatterns();