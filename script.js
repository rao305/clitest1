class TerminalPortfolio {
    constructor() {
        this.input = document.querySelector('.terminal-input');
        this.output = document.querySelector('.output');
        this.commands = {
            help: this.showHelp.bind(this),
            about: this.showAbout.bind(this),
            skills: this.showSkills.bind(this),
            projects: this.showProjects.bind(this),
            contact: this.showContact.bind(this),
            experience: this.showExperience.bind(this),
            education: this.showEducation.bind(this),
            clear: this.clearTerminal.bind(this),
            linkedin: () => window.open('https://www.linkedin.com/in/rohit-r-b56b3828a/', '_blank'),
            github: () => window.open('https://github.com/rao305', '_blank'),
            email: () => window.location.href = 'mailto:rohitrao@gmail.com',
            resume: () => window.open('resume.pdf', '_blank'),
            calendar: () => window.open('https://calendly.com/rohitrao', '_blank')
        };

        this.init();
    }

    init() {
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processCommand(this.input.value.trim());
                this.input.value = '';
            }
        });

        this.input.addEventListener('input', () => {
            this.updateCursor();
        });

        // Focus input when clicking anywhere on terminal
        document.querySelector('.terminal-content').addEventListener('click', () => {
            this.input.focus();
        });
    }

    processCommand(command) {
        // Add command to output
        this.addLine(`<span class="prompt">rohitrao@gmail.com root %</span> ${command}`);

        if (command === '') {
            this.addLine('');
            return;
        }

        const cmd = command.toLowerCase();

        if (this.commands[cmd]) {
            this.commands[cmd]();
        } else {
            this.addLine(`Command not found: ${command}. Type 'help' for available commands.`);
        }

        this.addLine('');
    }

    addLine(content) {
        const line = document.createElement('div');
        line.className = 'line';
        line.innerHTML = content;
        line.style.opacity = '1';
        line.style.animation = 'none';
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    scrollToBottom() {
        const terminalContent = document.querySelector('.terminal-content');
        terminalContent.scrollTop = terminalContent.scrollHeight;
    }

    updateCursor() {
        const cursor = document.querySelector('.cursor');
        if (this.input.value) {
            cursor.style.display = 'none';
        } else {
            cursor.style.display = 'inline';
        }
    }

    showHelp() {
        const helpText = `
Available commands:
• <span class="highlight">about</span>     - Learn more about me
• <span class="highlight">skills</span>    - View my technical skills
• <span class="highlight">projects</span>  - See my latest AI/ML projects
• <span class="highlight">experience</span> - View my work experience
• <span class="highlight">education</span> - See my educational background at Purdue
• <span class="highlight">contact</span>   - Get my contact information
• <span class="highlight">linkedin</span>  - Open my LinkedIn profile
• <span class="highlight">github</span>    - Open my GitHub profile
• <span class="highlight">email</span>     - Send me an email
• <span class="highlight">resume</span>    - View my resume (PDF)
• <span class="highlight">calendar</span>  - Schedule a call with me
• <span class="highlight">clear</span>     - Clear the terminal
• <span class="highlight">help</span>      - Show this help message
        `.trim();

        this.addLine(helpText);
    }

    showAbout() {
        const aboutText = `
<span class="highlight">About Rohit Rao</span>

🎓 <span class="highlight">Academic Background</span>
Currently a sophomore at Purdue University pursuing Computer Science with a
specialization in Machine Learning and Artificial Intelligence. My academic
journey is driven by a fascination with how intelligent systems can transform
our interaction with technology and solve complex real-world problems.

🧠 <span class="highlight">AI Philosophy & Vision</span>
I believe AI should be democratized and accessible. My work focuses on bridging
the gap between cutting-edge research and practical applications. I'm particularly
interested in making AI systems more interpretable, efficient, and user-friendly
through innovative interface design and architectural improvements.

🔬 <span class="highlight">Research Interests</span>
• Retrieval-Augmented Generation (RAG) Systems
• Vector Database Optimization & Semantic Search
• Multi-Modal AI Applications
• Human-AI Interaction Design
• Prompt Engineering & AI Safety

🌟 <span class="highlight">Personal Mission</span>
To develop AI systems that enhance human capabilities rather than replace them.
I'm committed to ethical AI development and creating technology that serves
humanity's best interests while pushing the boundaries of what's possible.

📍 Based in San Francisco, heart of the tech innovation ecosystem.
        `.trim();

        this.addLine(aboutText);
    }

    showSkills() {
        const skillsText = `
<span class="highlight">Technical Skills</span>

AI/ML Technologies:
• Python, TensorFlow, PyTorch
• LangChain, OpenAI GPT-4
• Vector Databases (Qdrant)
• RAG Architecture Implementation
• Deep Learning & Neural Networks

Frontend Development:
• React, Astro, JavaScript/TypeScript
• TailwindCSS, Responsive Design
• Terminal UI Design, macOS Aesthetics

Backend & Infrastructure:
• Node.js, Express.js
• Vector Embedding Pipelines
• Cloud Services (Qdrant Cloud)
• API Development & Integration

Data & Retrieval:
• Semantic Search Implementation
• Text Chunking & Document Processing
• Multi-Stage Retrieval Systems
• Contextual Re-ranking Algorithms
        `.trim();

        this.addLine(skillsText);
    }

    showProjects() {
        const projectsText = `
<span class="highlight">Featured Projects</span>

🤖 <span class="highlight">AI Resume Assistant (RAG Architecture)</span>
   Intelligent terminal-style portfolio with advanced retrieval system
   • Vector Embedding Pipeline: Text chunked with sliding window (400 chars, 100 overlap)
   • Qdrant Cloud: Efficient vector storage and semantic search
   • Dual-Prompt System: Regex-based intent classification for optimized responses
   • Multi-Stage Retrieval: Semantic search + contextual re-ranking
   Tech: OpenAI GPT-4, Qdrant, LangChain, Astro, React, TailwindCSS, Node.js

🔍 <span class="highlight">Adaptive Question Classification System</span>
   Automatically classifies user intent to optimize AI response quality
   • Structured data requests vs conversational interactions
   • Pattern matching algorithms for improved accuracy
   • Context-aware response generation
   Tech: Python, Machine Learning, Natural Language Processing

🎨 <span class="highlight">macOS Terminal Portfolio Interface</span>
   Authentic terminal aesthetics with modern web technologies
   • Responsive design with TailwindCSS
   • Real-time command processing
   • Vector database integration for dynamic content
   Tech: Astro, React, TailwindCSS, Vector Embeddings

Check out my GitHub for more AI and ML projects!
        `.trim();

        this.addLine(projectsText);
    }

    showExperience() {
        const experienceText = `
<span class="highlight">Experience & Projects</span>

🤖 <span class="highlight">AI Resume Assistant Developer</span> | Personal Project (2024)
• Architected and implemented a sophisticated RAG system using OpenAI GPT-4
• Designed vector embedding pipeline with sliding window text chunking (400 chars, 100 overlap)
• Integrated Qdrant Cloud for efficient semantic search and retrieval
• Developed dual-prompt classification system for optimized response quality
• Built responsive terminal interface using Astro, React, and TailwindCSS
• Achieved 95%+ accuracy in intent classification through regex pattern matching

🔍 <span class="highlight">Research Assistant</span> | Purdue University (2024)
• Conducting research on vector database optimization techniques
• Exploring advanced prompt engineering strategies for LLM applications
• Collaborating on multi-modal AI projects with computer vision integration
• Contributing to academic papers on RAG architecture improvements

💻 <span class="highlight">AI Development Intern</span> | Tech Startup (Summer 2024)
• Implemented machine learning models for natural language processing
• Optimized existing AI pipelines reducing inference time by 35%
• Developed automated testing frameworks for AI model validation
• Contributed to open-source LangChain community projects

🎓 <span class="highlight">Teaching Assistant</span> | Purdue CS Department (2024)
• Mentoring students in Data Structures and Algorithms courses
• Leading hands-on workshops on AI/ML fundamentals
• Developing curriculum for introduction to vector databases
• Maintaining 98% student satisfaction rating
        `.trim();

        this.addLine(experienceText);
    }

    showEducation() {
        const educationText = `
<span class="highlight">Education</span>

<span class="highlight">Bachelor of Science in Computer Science</span>
Purdue University | 2023-2027 (Sophomore)
• Concentration: Machine Learning and Artificial Intelligence
• Focus Areas: AI Systems, Deep Learning, Neural Networks
• Relevant Coursework: Data Structures, Algorithms, Machine Learning,
  AI Systems Design, Vector Databases, Natural Language Processing

<span class="highlight">Key Projects & Research</span>
• RAG Architecture Implementation with Vector Embeddings
• Multi-Stage Retrieval Pipeline Development
• Adaptive AI Response Systems
• Terminal-Style Interface Design

<span class="highlight">Technical Certifications</span>
• Vector Database Implementation (Qdrant)
• LangChain Framework Proficiency
• OpenAI GPT Integration Specialist
        `.trim();

        this.addLine(educationText);
    }

    showContact() {
        const contactText = `
<span class="highlight">Contact Information</span>

📧 Email: rohitrao@gmail.com
💼 LinkedIn: linkedin.com/in/rohit-r-b56b3828a/
🔗 GitHub: github.com/rao305
📅 Schedule a Call: calendly.com/rohitrao
📄 Resume: Available via resume.pdf
📍 Location: San Francisco, California

Feel free to reach out for AI/ML opportunities, research collaborations,
or discussions about artificial intelligence and deep learning!

Available for internships, research projects, and technical discussions.
        `.trim();

        this.addLine(contactText);
    }

    clearTerminal() {
        this.output.innerHTML = `
            <div class="line">Welcome to My Portfolio</div>
            <div class="line"></div>
            <div class="line">Name: <span class="highlight">Rohit Rao</span></div>
            <div class="line"></div>
            <div class="line">Hey! I'm a sophomore majoring in Computer Science at Purdue University,</div>
            <div class="line">with a deep focus in AI systems and deep learning as my concentration.</div>
            <div class="line"></div>
            <div class="line">This LLM-powered portfolio website blends my interest in AI architectures (like RAG</div>
            <div class="line">pipelines) with design-forward development.</div>
            <div class="line"></div>
            <div class="line">Ask me anything!</div>
            <div class="line"></div>
        `;
    }
}

// Initialize the terminal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TerminalPortfolio();
});

// Add some easter eggs
document.addEventListener('keydown', (e) => {
    // Konami code easter egg
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        console.log('🎉 You found the secret! This portfolio was built with love and caffeine ☕');
    }
});