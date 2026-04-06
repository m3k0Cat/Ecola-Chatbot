/**
 * ECOLA NLP UTILITIES
 * Natural language processing tools for advanced text analysis
 */

class EcolaNLP {
    constructor() {
        this.stopWords = new Set([
            'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', 'your',
            'yours', 'yourself', 'yourselves', 'he', 'him', 'his', 'himself', 'she',
            'her', 'hers', 'herself', 'it', 'its', 'itself', 'they', 'them', 'their',
            'theirs', 'themselves', 'what', 'which', 'who', 'whom', 'this', 'that',
            'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
            'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an',
            'the', 'and', 'but', 'if', 'or', 'because', 'as', 'until', 'while', 'of',
            'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into', 'through',
            'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down',
            'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then',
            'once'
        ]);

        this.positiveWords = new Set([
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome',
            'love', 'like', 'enjoy', 'happy', 'glad', 'pleased', 'delighted', 'excited',
            'brilliant', 'perfect', 'beautiful', 'nice', 'super', 'cool', 'fun', 'best',
            'better', 'positive', '优秀', 'nice', 'kind', 'sweet', 'lovely', 'pleasant',
            'joy', 'yay', 'yeah', 'yes', 'win', 'success', 'lucky', 'blessed'
        ]);

        this.negativeWords = new Set([
            'bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'angry', 'mad',
            'sad', 'unhappy', 'disappointed', 'frustrated', 'annoyed', 'upset', 'worst',
            'worse', 'negative', 'poor', 'fail', 'failure', 'wrong', 'stupid', 'dumb',
            'useless', 'terrible', 'horrible', 'disgusting', 'gross', 'ugly', 'boring',
            'lame', 'sucks', 'crap', 'shit', 'damn', 'hell', 'fuck'
        ]);

        this.questionWords = new Set([
            'what', 'when', 'where', 'which', 'who', 'whom', 'whose', 'why', 'how',
            'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might', 'must',
            'do', 'does', 'did', 'is', 'are', 'am', 'was', 'were'
        ]);

        this.entityPatterns = {
            email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
            url: /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g,
            phone: /(\+\d{1,2}\s?)?(\()?\d{3}(\))?[-.\s]?\d{3}[-.\s]?\d{4}/g,
            date: /\b(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})|(\d{4}[-/]\d{1,2}[-/]\d{1,2})\b/g,
            time: /\b((1[0-2]|0?[1-9]):([0-5][0-9])\s?(AM|PM|am|pm))|([01]?[0-9]|2[0-3]):([0-5][0-9])\b/g,
            money: /\$\s?\d+(\.\d{2})?|\d+(\.\d{2})?\s?(dollars?|bucks?|USD)/gi,
            number: /\b\d+(\.\d+)?\b/g,
            name: /\b[A-Z][a-z]+\s[A-Z][a-z]+\b/g  // Simple name pattern
        };
    }

    /**
     * Clean input text
     */
    clean(text) {
        return text
            .trim()
            .replace(/\s+/g, ' ')
            .replace(/[^\w\s\?\!\.\,\-\']/g, '');
    }

    /**
     * Tokenize text into words
     */
    tokenize(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 0);
    }

    /**
     * Normalize text
     */
    normalize(text) {
        return text
            .toLowerCase()
            .replace(/won't/g, 'will not')
            .replace(/can't/g, 'cannot')
            .replace(/n't/g, ' not')
            .replace(/\'re/g, ' are')
            .replace(/\'ve/g, ' have')
            .replace(/\'ll/g, ' will')
            .replace(/\'d/g, ' would')
            .replace(/\'m/g, ' am');
    }

    /**
     * Stem words (simple porter stemmer)
     */
    stem(text) {
        const tokens = this.tokenize(text);
        return tokens.map(word => this.stemWord(word)).join(' ');
    }

    /**
     * Stem individual word
     */
    stemWord(word) {
        // Simple stemming rules
        word = word.replace(/ies$/i, 'y');
        word = word.replace(/es$/i, 'e');
        word = word.replace(/s$/i, '');
        word = word.replace(/ing$/i, '');
        word = word.replace(/ed$/i, '');
        return word;
    }

    /**
     * Remove stop words
     */
    removeStopWords(tokens) {
        return tokens.filter(word => !this.stopWords.has(word.toLowerCase()));
    }

    /**
     * Extract keywords
     */
    extractKeywords(text) {
        const tokens = this.tokenize(text);
        const filtered = this.removeStopWords(tokens);
        
        // Count frequencies
        const freq = {};
        filtered.forEach(word => {
            freq[word] = (freq[word] || 0) + 1;
        });

        // Sort by frequency
        return Object.entries(freq)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([word]) => word);
    }

    /**
     * Extract entities
     */
    extractEntities(text) {
        const entities = {};

        for (const [type, pattern] of Object.entries(this.entityPatterns)) {
            const matches = text.match(pattern);
            if (matches && matches.length > 0) {
                entities[type] = matches[0];
            }
        }

        return entities;
    }

    /**
     * Extract questions
     */
    extractQuestions(text) {
        const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s);
        const questions = [];

        sentences.forEach(sentence => {
            const words = sentence.toLowerCase().split(/\s+/);
            if (words.some(w => this.questionWords.has(w)) || sentence.endsWith('?')) {
                questions.push(sentence);
            }
        });

        return questions;
    }

    /**
     * Analyze sentiment
     */
    analyzeSentiment(text) {
        const tokens = this.tokenize(text);
        
        let positiveCount = 0;
        let negativeCount = 0;

        tokens.forEach(word => {
            if (this.positiveWords.has(word)) positiveCount++;
            if (this.negativeWords.has(word)) negativeCount++;
        });

        // Calculate sentiment score
        const total = positiveCount + negativeCount;
        let score = total === 0 ? 0 : (positiveCount - negativeCount) / total;

        // Determine label
        let label = 'neutral';
        if (score > 0.2) label = 'positive';
        else if (score < -0.2) label = 'negative';

        return {
            score: score,
            label: label,
            positive: positiveCount,
            negative: negativeCount,
            confidence: Math.abs(score)
        };
    }

    /**
     * Extract topics using keyword clustering
     */
    extractTopics(text) {
        const keywords = this.extractKeywords(text);
        
        const topicMap = {
            technology: ['computer', 'phone', 'app', 'software', 'code', 'internet', 'ai', 'tech', 'digital', 'data'],
            science: ['science', 'research', 'study', 'experiment', 'theory', 'physics', 'chemistry', 'biology'],
            art: ['art', 'paint', 'draw', 'music', 'song', 'movie', 'film', 'book', 'story', 'creative'],
            sports: ['sport', 'game', 'play', 'team', 'win', 'match', 'football', 'basketball', 'soccer'],
            food: ['food', 'eat', 'cook', 'meal', 'dinner', 'lunch', 'breakfast', 'restaurant', 'recipe'],
            travel: ['travel', 'trip', 'vacation', 'visit', 'tour', 'country', 'city', 'hotel', 'flight'],
            work: ['work', 'job', 'career', 'business', 'office', 'meeting', 'project', 'task'],
            education: ['school', 'class', 'study', 'learn', 'teach', 'student', 'course', 'university'],
            health: ['health', 'fitness', 'exercise', 'doctor', 'medical', 'sick', 'pain', 'medicine'],
            emotion: ['feel', 'happy', 'sad', 'angry', 'love', 'hate', 'excited', 'worried', 'scared']
        };

        const topics = [];
        for (const [topic, relatedWords] of Object.entries(topicMap)) {
            const matches = keywords.filter(kw => relatedWords.some(rw => kw.includes(rw) || rw.includes(kw)));
            if (matches.length > 0) {
                topics.push(topic);
            }
        }

        return topics;
    }

    /**
     * Calculate text similarity (cosine similarity)
     */
    similarity(text1, text2) {
        const tokens1 = this.tokenize(text1);
        const tokens2 = this.tokenize(text2);

        const allTokens = [...new Set([...tokens1, ...tokens2])];
        
        const vector1 = allTokens.map(token => tokens1.filter(t => t === token).length);
        const vector2 = allTokens.map(token => tokens2.filter(t => t === token).length);

        const dotProduct = vector1.reduce((sum, val, i) => sum + val * vector2[i], 0);
        const magnitude1 = Math.sqrt(vector1.reduce((sum, val) => sum + val * val, 0));
        const magnitude2 = Math.sqrt(vector2.reduce((sum, val) => sum + val * val, 0));

        return magnitude1 && magnitude2 ? dotProduct / (magnitude1 * magnitude2) : 0;
    }

    /**
     * Extract noun phrases (simple version)
     */
    extractNounPhrases(text) {
        // Simple pattern: adjective* noun+
        const adjectives = /(good|great|big|small|new|old|high|low|long|short|hot|cold|young|beautiful)/i;
        const nouns = /(person|place|thing|idea|concept|system|process|method|way|time|day|year)/i;
        
        const words = text.split(/\s+/);
        const phrases = [];
        
        for (let i = 0; i < words.length - 1; i++) {
            if (adjectives.test(words[i]) && nouns.test(words[i + 1])) {
                phrases.push(`${words[i]} ${words[i + 1]}`);
            }
        }

        return phrases;
    }

    /**
     * Detect language patterns
     */
    detectPatterns(text) {
        return {
            hasQuestion: /\?/.test(text),
            hasExclamation: /!/.test(text),
            hasNegation: /(no|not|never|nothing|nowhere|neither|nobody|none)/i.test(text),
            hasComparison: /(better|worse|more|less|than|like|as)/i.test(text),
            hasFutureTense: /(will|gonna|going\s+to|shall)/i.test(text),
            hasPastTense: /(was|were|had|did|been)/i.test(text),
            hasModal: /(can|could|would|should|may|might|must)/i.test(text),
            wordCount: text.split(/\s+/).length,
            characterCount: text.length,
            averageWordLength: text.split(/\s+/).reduce((sum, w) => sum + w.length, 0) / text.split(/\s+/).length
        };
    }
}

// Initialize NLP
const nlp = new EcolaNLP();