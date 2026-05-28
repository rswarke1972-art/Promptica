const categories = [
  {
    name: "Writing",
    icon: "pen",
    description: "Draft, rewrite, summarize, and shape ideas into clearer language."
  },
  {
    name: "Learning",
    icon: "book",
    description: "Turn ChatGPT into a tutor, quiz maker, explainer, or study partner."
  },
  {
    name: "Work",
    icon: "briefcase",
    description: "Plan meetings, emails, decisions, workflows, and operational tasks."
  },
  {
    name: "Coding",
    icon: "code",
    description: "Debug, document, review, and reason through software problems."
  },
  {
    name: "Research",
    icon: "search",
    description: "Compare ideas, extract themes, ask better questions, and evaluate claims."
  },
  {
    name: "Creative",
    icon: "spark",
    description: "Generate concepts, campaigns, stories, naming systems, and variants."
  }
];

const prompts = [
  {
    title: "Clear Rewrite Coach",
    category: "Writing",
    difficulty: "Beginner",
    summary: "Improve rough text while preserving the original intent.",
    prompt: "Act as a concise writing coach. Rewrite the text below for clarity, flow, and plain language. Keep the meaning intact, remove filler, and explain the three most important edits you made. Text: [paste text]"
  },
  {
    title: "Executive Summary",
    category: "Writing",
    difficulty: "Beginner",
    summary: "Turn a long note into a short decision-ready brief.",
    prompt: "Summarize the following content for a busy executive. Use five bullets: context, key facts, risks, recommended action, and open questions. Keep it under 180 words. Content: [paste content]"
  },
  {
    title: "Tone Transformer",
    category: "Writing",
    difficulty: "Intermediate",
    summary: "Adapt tone without changing substance.",
    prompt: "Rewrite this message in three tones: warm professional, direct and brief, and confident but friendly. Keep the facts unchanged. After the rewrites, recommend the best version for [audience]. Message: [paste message]"
  },
  {
    title: "Socratic Tutor",
    category: "Learning",
    difficulty: "Beginner",
    summary: "Learn a topic through guided questions.",
    prompt: "Act as a Socratic tutor for [topic]. Ask me one question at a time, wait for my answer, then give feedback and a slightly harder follow-up. Start with a quick diagnostic question."
  },
  {
    title: "Exam Drill Builder",
    category: "Learning",
    difficulty: "Intermediate",
    summary: "Create targeted practice from weak spots.",
    prompt: "Create a study drill for [topic] focused on my weak areas: [weak areas]. Include 10 questions across easy, medium, and hard levels. After each answer, explain the reasoning and show a memory cue."
  },
  {
    title: "Explain Like Layers",
    category: "Learning",
    difficulty: "Beginner",
    summary: "Get explanations at increasing depth.",
    prompt: "Explain [concept] in four layers: simple analogy, beginner explanation, technical explanation, and real-world application. End with three checks for understanding."
  },
  {
    title: "Meeting Prep Brief",
    category: "Work",
    difficulty: "Beginner",
    summary: "Prepare for a meeting with agenda and talking points.",
    prompt: "Help me prepare for a [meeting type] with [audience]. Create a concise agenda, the top five talking points, likely objections, and a closing question that moves the conversation forward."
  },
  {
    title: "Decision Matrix",
    category: "Work",
    difficulty: "Intermediate",
    summary: "Compare options using weighted criteria.",
    prompt: "Build a decision matrix for these options: [options]. Use these criteria: [criteria]. Suggest weights, score each option from 1 to 5, explain tradeoffs, and recommend the best path with assumptions."
  },
  {
    title: "Operating Plan",
    category: "Work",
    difficulty: "Advanced",
    summary: "Translate a goal into milestones and owners.",
    prompt: "Create a 30-60-90 day operating plan for this goal: [goal]. Include milestones, owners, weekly rituals, leading indicators, risks, and a simple status reporting format."
  },
  {
    title: "Code Review Partner",
    category: "Coding",
    difficulty: "Intermediate",
    summary: "Find bugs and test gaps in a code change.",
    prompt: "Act as a senior code reviewer. Review the following code for correctness, edge cases, security, performance, and missing tests. Lead with the highest-risk findings and cite exact lines when possible. Code: [paste code]"
  },
  {
    title: "Debugging Ladder",
    category: "Coding",
    difficulty: "Beginner",
    summary: "Work through a bug without jumping to conclusions.",
    prompt: "Help me debug this issue step by step. First ask for the minimum missing context. Then list likely causes, the fastest checks, and one experiment at a time. Error or behavior: [describe issue]"
  },
  {
    title: "Architecture Tradeoff",
    category: "Coding",
    difficulty: "Advanced",
    summary: "Compare technical approaches with consequences.",
    prompt: "Compare these architecture options for [system]: [options]. Evaluate scalability, complexity, cost, failure modes, developer experience, and migration risk. End with a recommendation and a small proof-of-concept plan."
  },
  {
    title: "Research Question Mapper",
    category: "Research",
    difficulty: "Intermediate",
    summary: "Turn a broad topic into sharper research angles.",
    prompt: "Map the research space for [topic]. Give me key subquestions, competing hypotheses, useful sources to look for, terms to search, and what evidence would change my mind."
  },
  {
    title: "Claim Evaluator",
    category: "Research",
    difficulty: "Advanced",
    summary: "Pressure-test an argument or source.",
    prompt: "Evaluate this claim: [claim]. Separate evidence, assumptions, missing context, counterarguments, and possible biases. Give a confidence level and explain what would strengthen or weaken it."
  },
  {
    title: "Theme Extractor",
    category: "Research",
    difficulty: "Beginner",
    summary: "Pull patterns from notes or interviews.",
    prompt: "Analyze these notes and extract the top themes. For each theme, include supporting quotes or examples, frequency, tension or contradiction, and one follow-up question. Notes: [paste notes]"
  },
  {
    title: "Campaign Concept Sprint",
    category: "Creative",
    difficulty: "Intermediate",
    summary: "Generate distinct ideas instead of near-duplicates.",
    prompt: "Create 12 campaign concepts for [product or idea]. Make them meaningfully different. For each, include the core insight, tagline, visual direction, audience fit, and why it might work."
  },
  {
    title: "Story Premise Lab",
    category: "Creative",
    difficulty: "Beginner",
    summary: "Develop story ideas with stakes and tension.",
    prompt: "Generate five story premises about [theme]. Each premise should include protagonist, desire, obstacle, setting, emotional hook, and a surprising complication."
  },
  {
    title: "Brand Naming Matrix",
    category: "Creative",
    difficulty: "Advanced",
    summary: "Explore names by strategy and positioning.",
    prompt: "Generate brand names for [offering]. Organize them by naming strategy: descriptive, metaphorical, invented, compound, and premium. Include rationale, tone, risks, and the strongest five picks."
  },
  {
    title: "Paragraph Compressor",
    category: "Writing",
    difficulty: "Beginner",
    summary: "Shorten text without losing the point.",
    prompt: "Compress this text by 40 percent while keeping the main idea, important facts, and natural voice. Then list anything you removed that might matter. Text: [paste text]"
  },
  {
    title: "Argument Builder",
    category: "Writing",
    difficulty: "Advanced",
    summary: "Build a stronger persuasive structure.",
    prompt: "Help me strengthen this argument for [audience]. Identify the claim, evidence, assumptions, weak points, and missing proof. Then rewrite it with a clearer structure and a stronger close. Draft: [paste draft]"
  },
  {
    title: "Outline Expander",
    category: "Writing",
    difficulty: "Intermediate",
    summary: "Turn bullets into a complete draft plan.",
    prompt: "Turn this outline into a detailed writing plan. Add section goals, key points, examples to include, transitions, and a suggested opening and closing. Outline: [paste outline]"
  },
  {
    title: "Concept Flashcards",
    category: "Learning",
    difficulty: "Beginner",
    summary: "Create flashcards for recall practice.",
    prompt: "Create 20 flashcards for [topic]. Mix definitions, examples, comparisons, and application questions. Put the answer after each question and mark the five most important cards."
  },
  {
    title: "Mistake Analyzer",
    category: "Learning",
    difficulty: "Intermediate",
    summary: "Learn from incorrect answers.",
    prompt: "Analyze my answer to this question. Explain what I got right, where my reasoning went wrong, the correct reasoning path, and one similar practice question. Question: [question] My answer: [answer]"
  },
  {
    title: "Mastery Roadmap",
    category: "Learning",
    difficulty: "Advanced",
    summary: "Plan a structured path through a complex skill.",
    prompt: "Create a mastery roadmap for learning [skill] in [timeframe]. Include prerequisite concepts, weekly milestones, practice projects, feedback loops, common traps, and measurable signs of progress."
  },
  {
    title: "Email Polisher",
    category: "Work",
    difficulty: "Beginner",
    summary: "Make workplace messages clearer and kinder.",
    prompt: "Improve this workplace email. Make it clear, concise, and respectful. Keep the ask obvious, remove passive-aggressive wording, and provide a subject line. Email: [paste email]"
  },
  {
    title: "Risk Register",
    category: "Work",
    difficulty: "Intermediate",
    summary: "Spot risks before a project starts.",
    prompt: "Create a risk register for this project: [project]. Include risk, likelihood, impact, early warning signal, mitigation, owner, and contingency plan."
  },
  {
    title: "Stakeholder Map",
    category: "Work",
    difficulty: "Advanced",
    summary: "Plan communication for a complex initiative.",
    prompt: "Build a stakeholder map for [initiative]. Segment stakeholders by influence and interest, list likely concerns, message strategy, meeting cadence, and what each group needs to decide or support."
  },
  {
    title: "Test Case Generator",
    category: "Coding",
    difficulty: "Intermediate",
    summary: "Generate focused tests from behavior.",
    prompt: "Generate test cases for this function or feature: [description or code]. Cover happy path, edge cases, invalid input, state transitions, and regression risks. Include clear test names and expected results."
  },
  {
    title: "Refactor Guide",
    category: "Coding",
    difficulty: "Advanced",
    summary: "Plan a careful refactor in stages.",
    prompt: "Plan a refactor for this code. Identify the behavior to preserve, design smells, smallest safe steps, tests to add first, and rollback points. Code or context: [paste code or describe system]"
  },
  {
    title: "API Documentation Draft",
    category: "Coding",
    difficulty: "Beginner",
    summary: "Create docs from an endpoint or function.",
    prompt: "Write developer documentation for this API or function. Include purpose, parameters, return value, examples, errors, edge cases, and one quickstart snippet. Source: [paste code or endpoint details]"
  },
  {
    title: "Source Comparison",
    category: "Research",
    difficulty: "Intermediate",
    summary: "Compare sources for overlap and disagreement.",
    prompt: "Compare these sources on [topic]. Identify agreements, disagreements, missing context, strongest evidence, weakest evidence, and questions I should investigate next. Sources: [paste summaries or links]"
  },
  {
    title: "Interview Question Set",
    category: "Research",
    difficulty: "Beginner",
    summary: "Prepare better qualitative research questions.",
    prompt: "Create interview questions for learning about [topic or user behavior]. Include warm-up, behavior-based, pain-point, decision, and follow-up questions. Avoid leading phrasing."
  },
  {
    title: "Evidence Table",
    category: "Research",
    difficulty: "Advanced",
    summary: "Organize evidence around a decision.",
    prompt: "Build an evidence table for deciding whether [claim or proposal] is true or useful. Columns: evidence, source quality, relevance, uncertainty, counterpoint, and implication."
  },
  {
    title: "Idea Remix",
    category: "Creative",
    difficulty: "Beginner",
    summary: "Create variations from one starting idea.",
    prompt: "Generate 15 variations of this idea: [idea]. Make five safer, five stranger, and five more premium. For each, include what changed and when the variation would be useful."
  },
  {
    title: "Visual Direction Board",
    category: "Creative",
    difficulty: "Intermediate",
    summary: "Translate a concept into visual language.",
    prompt: "Create a visual direction board for [project]. Include mood, color notes, typography direction, imagery style, layout principles, references to avoid, and three distinct creative routes."
  },
  {
    title: "Worldbuilding Sheet",
    category: "Creative",
    difficulty: "Advanced",
    summary: "Design a rich fictional setting.",
    prompt: "Build a worldbuilding sheet for [setting idea]. Include history, geography, culture, power structures, conflicts, everyday details, rules, and story hooks that reveal the world through action."
  }
];

const state = {
  query: "",
  difficulty: "All",
  category: "All"
};

const categoryGrid = document.querySelector("#categoryGrid");
const promptGrid = document.querySelector("#promptGrid");
const searchInput = document.querySelector("#searchInput");
const resultsCount = document.querySelector("#resultsCount");
const emptyState = document.querySelector("#emptyState");
const clearFilters = document.querySelector("#clearFilters");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const copyIcon = `
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M9 9h9v11H9z"></path>
    <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"></path>
  </svg>
`;

const checkIcon = `
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="m5 12 4 4L19 6"></path>
  </svg>
`;

const categoryIcons = {
  pen: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>`,
  book: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"></path></svg>`,
  briefcase: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1"></path><path d="M3 7h18v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><path d="M3 13h18"></path></svg>`,
  code: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 18-6-6 6-6"></path><path d="m15 6 6 6-6 6"></path></svg>`,
  search: `<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>`,
  spark: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2l1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7Z"></path><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z"></path></svg>`
};

function categoryCount(name) {
  return prompts.filter((prompt) => prompt.category === name).length;
}

function renderCategories() {
  categoryGrid.innerHTML = categories
    .map((category) => {
      const activeClass = state.category === category.name ? " active" : "";

      return `
        <button class="category-card${activeClass}" type="button" data-category="${category.name}">
          <span class="category-icon" aria-hidden="true">${categoryIcons[category.icon]}</span>
          <h3>${category.name}</h3>
          <p>${category.description}</p>
          <span class="category-count">${categoryCount(category.name)} prompts</span>
        </button>
      `;
    })
    .join("");

  categoryGrid.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      state.category = state.category === category ? "All" : category;
      render();
      document.querySelector("#library").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function matchesPrompt(prompt) {
  const searchable = `${prompt.title} ${prompt.category} ${prompt.difficulty} ${prompt.summary} ${prompt.prompt}`.toLowerCase();
  const matchesQuery = searchable.includes(state.query.trim().toLowerCase());
  const matchesDifficulty = state.difficulty === "All" || prompt.difficulty === state.difficulty;
  const matchesCategory = state.category === "All" || prompt.category === state.category;

  return matchesQuery && matchesDifficulty && matchesCategory;
}

function renderPrompts() {
  const filteredPrompts = prompts.filter(matchesPrompt);

  promptGrid.innerHTML = filteredPrompts
    .map((prompt, index) => {
      const difficultyClass = prompt.difficulty.toLowerCase();
      const hasLongPrompt = prompt.prompt.length > 155;

      return `
        <article class="prompt-card">
          <div class="prompt-topline">
            <span class="pill">${prompt.category}</span>
            <span class="pill difficulty ${difficultyClass}">${prompt.difficulty}</span>
          </div>
          <h3>${prompt.title}</h3>
          <p>${prompt.summary}</p>
          <div class="prompt-body">
            <div class="prompt-text${hasLongPrompt ? " is-collapsed" : ""}" id="prompt-text-${index}">${prompt.prompt}</div>
            ${hasLongPrompt ? `<button class="show-more-button" type="button" aria-expanded="false" aria-controls="prompt-text-${index}">Show More</button>` : ""}
          </div>
          <div class="prompt-footer">
            <span>${prompt.prompt.length} characters</span>
            <button class="copy-button" type="button" data-index="${index}">${copyIcon}<span>Copy</span></button>
          </div>
        </article>
      `;
    })
    .join("");

  promptGrid.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", () => copyPrompt(filteredPrompts[button.dataset.index].prompt, button));
  });

  promptGrid.querySelectorAll(".show-more-button").forEach((button) => {
    button.addEventListener("click", () => {
      const promptText = document.querySelector(`#${button.getAttribute("aria-controls")}`);
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!isExpanded));
      button.textContent = isExpanded ? "Show More" : "Show Less";
      promptText.classList.toggle("is-collapsed", isExpanded);
    });
  });

  resultsCount.textContent = `${filteredPrompts.length} ${filteredPrompts.length === 1 ? "prompt" : "prompts"}`;
  emptyState.hidden = filteredPrompts.length > 0;
}

async function copyPrompt(text, button) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    button.innerHTML = `${checkIcon}<span>Copied</span>`;
    button.classList.add("copied");
    window.setTimeout(() => {
      button.innerHTML = `${copyIcon}<span>Copy</span>`;
      button.classList.remove("copied");
    }, 1600);
  } catch (error) {
    button.innerHTML = `<span>Try again</span>`;
    window.setTimeout(() => {
      button.innerHTML = `${copyIcon}<span>Copy</span>`;
    }, 1600);
  }
}

function syncFilters() {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.difficulty);
  });
}

function render() {
  renderCategories();
  renderPrompts();
  syncFilters();
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderPrompts();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.difficulty = button.dataset.filter;
    renderPrompts();
    syncFilters();
  });
});

clearFilters.addEventListener("click", () => {
  state.query = "";
  state.difficulty = "All";
  state.category = "All";
  searchInput.value = "";
  render();
});

render();
