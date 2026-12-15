// Blog posts batch 4. Each post goes live on its "date" (the daily job builds it).
export const POSTS = [
  {
    slug: "ai-employee-examples-10-jobs",
    title: "AI Employee Examples: 10 Jobs You Can Give an AI Helper",
    desc: "Ten real jobs you can hand to an AI employee in a small online business, with a copy-and-paste setup for each, and honest limits on what it should not do.",
    date: "2026-12-30",
    tag: "AI EMPLOYEES",
    crumb: "AI employees",
    minutes: 10,
    lede: "An AI employee is not a robot in your office. It is a helper with one clear job. Here are ten jobs you can give one, with a setup you can copy.",
    body: `
<h2>What an AI employee really is</h2>
<p>If you have not read it yet, start with <a href="/blog/what-is-an-ai-employee/">What Is an AI Employee?</a> The short version: an AI employee is a tool like Claude that you teach to do one job, the same way, every time.</p>
<p>You give it three things: a job, some rules, and a little about you. That is all. It works best when the job is small and clear.</p>
<p>I run my business with a team of AI helpers. They do the first draft of most of the work. I do the checking and the heart. Your results will depend on your work and how clearly you teach each helper.</p>

<h2>The setup you will reuse for every job</h2>
<p>Every example below follows the same simple pattern. Copy it and fill in the blanks:</p>
<div class="prompt">
You are my [job name]. Your one job is to [what it does].<br>
Always: [what you want every time].<br>
Never: [what you never want].<br>
When I give you [what you give it], you give me [what you want back].
</div>
<p>If you have a <a href="/blog/what-is-a-brain-file/">brain file</a>, paste it in first. It tells the helper who you are and who you help.</p>

<h2>Job 1: The idea helper</h2>
<p>Finds ideas for posts, products or emails so you never face a blank page.</p>
<div class="prompt">
You are my idea helper. Your one job is to give me ideas for [posts / products / emails] for [my one person]. Always: give 10 ideas, each in one line. Never: suggest anything that promises money or fast results. When I give you a topic, you give me 10 ideas.
</div>

<h2>Job 2: The first-draft writer</h2>
<p>Turns your rough notes into a clean first draft.</p>
<div class="prompt">
You are my first-draft writer. Your one job is to turn my rough notes into a clear draft. Always: use short sentences and plain words. Never: add facts or stories I did not give you. When I paste notes, you give me a draft and mark any gaps with [add my story here].
</div>

<h2>Job 3: The editor</h2>
<p>Makes your writing shorter and clearer, in your voice.</p>
<div class="prompt">
You are my editor. Your one job is to make my writing clearer and shorter. Always: keep my voice and show what you changed. Never: add new ideas. When I paste a draft, you give me the improved version.
</div>

<h2>Job 4: The social media planner</h2>
<p>Plans a week of posts around one theme. I wrote the full steps in <a href="/blog/how-to-write-a-week-of-social-media-posts-with-ai/">How to Write a Week of Social Media Posts With AI</a>.</p>
<div class="prompt">
You are my social media planner. Your one job is to plan 7 posts around one theme. Always: mix a tip, a story, a mistake, a question and a gentle invitation. Never: use hype or income promises. When I give you a theme, you give me a one-line plan for each of the 7 days.
</div>

<h2>Job 5: The email writer</h2>
<div class="prompt">
You are my email writer. Your one job is to write short, friendly emails to my subscribers. Always: under 200 words, one tip, one clear next step. Never: pressure anyone to buy. When I give you a topic and a true story, you give me the email.
</div>

<h2>Job 6: The question answerer</h2>
<p>If people keep asking you the same things, this helper drafts warm answers you can check and send.</p>
<div class="prompt">
You are my question answerer. Your one job is to draft replies to common questions. Always: be kind, clear and under 80 words. Never: promise results or make up facts about my products. When I paste a question, you give me a draft reply. If you are not sure, say so.
</div>
<p>Always read the reply before it goes out. You are the one who sends it.</p>

<h2>Job 7: The product outliner</h2>
<p>Builds the outline for a guide, checklist or workbook. See <a href="/blog/how-to-make-a-digital-product-with-no-tech-skills/">How to Make a Digital Product With No Tech Skills</a> for the full process.</p>
<div class="prompt">
You are my product outliner. Your one job is to outline short guides. Always: 6 to 8 sections, in the order a beginner needs them. Never: add fluff. When I give you a title and my reader, you give me the outline.
</div>

<h2>Job 8: The planner</h2>
<div class="prompt">
You are my weekly planner. Your one job is to turn my to-do list into a calm day-by-day plan. Always: put the hardest task first and leave one empty afternoon. Never: schedule more than 3 big tasks in a day. When I give you my list and my hours, you give me the plan.
</div>

<h2>Job 9: The researcher</h2>
<div class="prompt">
You are my researcher. Your one job is to explain a topic to me like I am a smart beginner. Always: give the 5 key points and 3 common mistakes. Never: pretend to be sure when you are not. When I give you a topic, you give me a short summary and the questions I should ask next.
</div>
<p>Double-check any fact that matters. AI can be wrong.</p>

<h2>Job 10: The first reader</h2>
<p>My favorite one. It reads your work like a stranger and tells you what is confusing.</p>
<div class="prompt">
You are my first reader. Your one job is to read my work as a complete beginner. Always: tell me where you got confused and which steps felt missing. Never: just say it is good. When I paste my work, you give me honest feedback.
</div>

<h2>What an AI employee should not do</h2>
<ul>
<li><b>Make promises for you.</b> No income claims, no guaranteed results.</li>
<li><b>Invent people or stories.</b> Only real ones.</li>
<li><b>Hold private information.</b> Keep passwords, bank details and other people's private data out of the chat.</li>
<li><b>Make the final call.</b> It helps you think. You decide.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><b>Giving one helper five jobs.</b> One job each works better.</li>
<li><b>Skipping the rules.</b> The "Never" line saves you the most trouble.</li>
<li><b>Not correcting it.</b> When it gets something wrong, tell it, and ask it to remember.</li>
<li><b>Building ten at once.</b> Start with one.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Do I need to pay for this?</h3>
<p>You can try it on Claude's free plan. Check current plans at <a href="https://claude.com/pricing" target="_blank" rel="noopener">claude.com/pricing</a>.</p>
<h3>Do I need to know code?</h3>
<p>No. You type in plain words.</p>
<h3>Which job should I start with?</h3>
<p>The editor (job 3) or the planner (job 8). You see a useful result in minutes.</p>
<h3>Does the AI remember my helper next time?</h3>
<p>Save your setup in a document and paste it each time, or use a project in Claude to keep it. Check what your plan offers.</p>

<h2>Where to go next</h2>
<p>Pick one job, copy the setup and try it today. If you want the whole system in order, with the exact steps I use, start with the free guide below.</p>
`,
  },
  {
    slug: "how-to-build-your-first-ai-employee-in-30-minutes",
    title: "How to Build Your First AI Employee in 30 Minutes",
    desc: "A calm, step-by-step way to build your first AI employee with Claude in about 30 minutes, with the exact prompts, a test run and fixes for common problems.",
    date: "2027-01-02",
    tag: "AI EMPLOYEES",
    crumb: "AI employees",
    minutes: 10,
    lede: "You do not need to be technical to build an AI employee. You need about 30 minutes and one small job to hand off. Here is the whole process.",
    body: `
<h2>Before you start</h2>
<p>An AI employee is one job, taught clearly to Claude, so it does that job the same way each time. If you want the full idea first, read <a href="/blog/what-is-an-ai-employee/">What Is an AI Employee?</a></p>
<p>You will need:</p>
<ul>
<li>A Claude account. There is a free plan to start with. Check current plans at <a href="https://claude.com/pricing" target="_blank" rel="noopener">claude.com/pricing</a>.</li>
<li>One small job you do often and find tiring.</li>
<li>About 30 minutes, with a cup of tea.</li>
</ul>

<h2>Minutes 0 to 5: Pick the job</h2>
<p>Choose a job that is small, repeated and has a clear result. Good first jobs:</p>
<ul>
<li>Turning rough notes into a post draft.</li>
<li>Writing replies to the same few questions.</li>
<li>Planning your week.</li>
<li>Reading your work and telling you what is confusing.</li>
</ul>
<p>Bad first jobs: "run my whole business" or "make me money". Those are too big and not honest. Pick the smallest useful job.</p>

<h2>Minutes 5 to 15: Teach it who you are</h2>
<p>A helper that does not know you will sound like everyone else. So we make a short <a href="/blog/what-is-a-brain-file/">brain file</a>. Ask Claude to interview you:</p>
<div class="prompt">
Interview me, one question at a time, to build a short "brain file" about my business. Ask about: who I help, what problem I solve, how I like to talk (words I use and words I never use), and what I never want to say. After 8 questions, write the brain file in under 300 words.
</div>
<p>Answer in your own words. Short answers are fine. Then read the result. Fix anything wrong, and save it in a document. You will paste it into your helper.</p>

<h2>Minutes 15 to 20: Write the job description</h2>
<p>Now give the helper its job. Use this simple pattern:</p>
<div class="prompt">
You are my [job name]. Your one job is to [what it does].<br>
Always: [what you want every time].<br>
Never: [what you never want].<br>
When I give you [what you give it], you give me [what you want back].
</div>
<p>Here is a filled-in example, a post draft helper:</p>
<div class="prompt">
You are my post helper. Your one job is to turn my rough notes into a short social media post.<br>
Always: use short sentences, plain words, and my voice from the brain file.<br>
Never: add facts or stories I did not give you, use hype, or promise money or results.<br>
When I give you rough notes, you give me one post and a one-line question to end it.
</div>
<p>Paste your brain file first, then this job description, in a new chat. That is your employee.</p>

<h2>Minutes 20 to 25: Give it a real task</h2>
<p>Do not test it with a made-up task. Give it something you really need. For the post helper, type some real rough notes about something you actually know.</p>
<p>Then read the result out loud. Ask yourself:</p>
<ul>
<li>Does this sound like me?</li>
<li>Is everything in it true?</li>
<li>Would my reader understand it?</li>
</ul>

<h2>Minutes 25 to 30: Correct it and save the lesson</h2>
<p>This step is what turns a tool into an employee. Tell it exactly what to fix, then ask it to remember:</p>
<div class="prompt">
That was close. Fix these things: [for example, "too formal", "I never say 'utilize'", "too long"]. Then update your job description so you do this every time. Show me the new version of the job description.
</div>
<p>Copy the updated job description into your document. Next time, paste it first and your helper starts better than before. That is how it improves, one correction at a time.</p>

<h2>If something goes wrong</h2>
<ul>
<li><b>It sounds stiff.</b> Paste two real things you wrote and say: "Match this voice."</li>
<li><b>It makes things up.</b> Add to the Never line: "Do not invent facts, names or stories. If you are missing something, ask me."</li>
<li><b>It writes too much.</b> Add a limit: "Under 100 words."</li>
<li><b>It forgets the rules.</b> Paste the job description again at the start of each new chat.</li>
<li><b>The answer is wrong.</b> Say so. Ask it to explain its thinking. Always check facts that matter.</li>
</ul>

<h2>After your first employee</h2>
<p>Use it for a week. Only add a second helper when the first one runs smoothly. I built mine one at a time. See <a href="/blog/ai-employee-examples-10-jobs/">AI Employee Examples: 10 Jobs You Can Give an AI Helper</a> for the next ones to try.</p>

<h2>Common mistakes</h2>
<ul>
<li><b>Skipping the brain file.</b> Without it, everything sounds generic.</li>
<li><b>Making the job too big.</b> One job, done well.</li>
<li><b>Never checking the work.</b> Always read it. You are the owner.</li>
<li><b>Putting private data in.</b> No passwords or bank details. Ever.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Is 30 minutes realistic?</h3>
<p>For a first small helper, yes. Your first try may take a little longer. That is normal.</p>
<h3>Do I need a paid plan?</h3>
<p>You can start on the free plan. If you find you use it daily, you can look at paid options later.</p>
<h3>Do I need to show my face or be technical?</h3>
<p>No to both. You type in plain words.</p>
<h3>Will it do all my work?</h3>
<p>No. It does the first draft. You check and add your heart. Results vary with your work and how clearly you teach it.</p>

<h2>Where to go next</h2>
<p>If you want the full path, from your first helper to a small system that runs your week, the free guide below walks you through it, step by step.</p>
`,
  },
  {
    slug: "ai-digital-products-you-can-make-this-week",
    title: "AI Digital Products You Can Make This Week: 12 Ideas",
    desc: "Twelve simple digital product ideas you can make with AI in a week, which ones suit beginners over 50, and how to choose the right one for you.",
    date: "2027-01-05",
    tag: "DIGITAL PRODUCTS",
    crumb: "Digital products",
    minutes: 10,
    lede: "Not sure what to make? Here are twelve simple digital product ideas you can build with AI in about a week, and an easy way to pick the one that fits you.",
    body: `
<h2>What makes a good first product</h2>
<p>A good first product is small, clear and useful to one kind of person. It solves one problem. It is easy to understand in one sentence.</p>
<p>Smaller is better. A 10-page guide that gets read beats a 100-page book that does not. I have sold more than 30,000 products over the years, and many of the most useful ones were simple.</p>
<p>If you want the step-by-step process once you choose, read <a href="/blog/how-to-make-a-digital-product-with-no-tech-skills/">How to Make a Digital Product With No Tech Skills</a>.</p>

<h2>12 ideas</h2>
<h3>1. A short how-to guide</h3>
<p>Walk someone through one task from start to finish. Example: "How to set up your first email list."</p>
<h3>2. A checklist</h3>
<p>One page that stops people from forgetting steps. Example: "Before you post: a 10-point check."</p>
<h3>3. A 7-day plan</h3>
<p>A small daily plan toward one goal. People like a clear start and finish.</p>
<h3>4. A workbook</h3>
<p>A guide with spaces to fill in. It helps people think and act, not just read.</p>
<h3>5. A prompt pack</h3>
<p>A set of copy-and-paste prompts for one job, like "20 prompts for writing your About page."</p>
<h3>6. A template set</h3>
<p>Ready-made layouts people fill in: planners, trackers, message templates.</p>
<h3>7. A content calendar</h3>
<p>A month of post ideas for one topic, ready to adapt.</p>
<h3>8. A swipe file</h3>
<p>A collection of examples, such as opening lines for emails, with your notes on why they work. Write your own, never copy someone else's.</p>
<h3>9. A beginner's glossary</h3>
<p>Plain-words meanings for confusing terms in one field. People searching for answers love these.</p>
<h3>10. A mini course in text</h3>
<p>Five short lessons sent by email or in a document, each with one small action.</p>
<h3>11. A planner or journal</h3>
<p>Pages for habits, goals or reflection, built around one theme.</p>
<h3>12. A "start here" bundle</h3>
<p>A small set that combines a guide, a checklist and prompts for one goal.</p>

<h2>How to choose your one</h2>
<p>Ask three questions:</p>
<ol>
<li><b>Whom do I know best?</b> Think of one kind of person you understand from your own life.</li>
<li><b>What did I figure out the hard way?</b> Your mistakes are the best material for a guide.</li>
<li><b>Which format can I finish this week?</b> Choose the smallest one.</li>
</ol>
<p>Then ask Claude to help you narrow it down:</p>
<div class="prompt">
Here are my past jobs, my skills and things people ask me for help with: [list them]. I want to make a simple digital product this week with AI. From these 12 formats, [paste the list], pick the best 3 for me. For each one, tell me who it would help, the one problem it solves and how long it might take me. Use plain words and do not promise any income.
</div>

<h2>A simple 7-day plan</h2>
<ul>
<li><b>Day 1:</b> Choose your person, problem and format.</li>
<li><b>Day 2:</b> Make the outline with Claude.</li>
<li><b>Day 3 and 4:</b> Draft one section at a time. Add your own true stories.</li>
<li><b>Day 5:</b> Make it look clean in Canva or Google Docs.</li>
<li><b>Day 6:</b> Ask Claude to read it as a beginner. Fix what is unclear.</li>
<li><b>Day 7:</b> Share it with a few real people for feedback.</li>
</ul>

<h2>Honest things to know</h2>
<ul>
<li><b>AI writes a first draft. You make it yours.</b> Always read it, fix it and add your real stories.</li>
<li><b>Do not promise results.</b> Say what the product shows, not what the reader will earn.</li>
<li><b>Do not copy.</b> Use your own words and ideas. Never take someone else's work.</li>
<li><b>Check facts.</b> If your product includes facts or numbers, verify them.</li>
<li><b>Not every product sells.</b> I cannot promise your results. Testing small is the safe way.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><b>Making it too big.</b> Finish a small version first.</li>
<li><b>Choosing a topic you do not care about.</b> You will not finish it.</li>
<li><b>Aiming at everyone.</b> One person, one problem.</li>
<li><b>Skipping feedback.</b> Show it to a few people before you share it widely.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Do I need to be an expert?</h3>
<p>No. You need to be a step ahead of the person you help, and honest about what you know.</p>
<h3>Which idea is easiest for a beginner?</h3>
<p>A checklist or a short how-to guide. Both are small and quick to finish.</p>
<h3>Do I need a website?</h3>
<p>Not at first. Test your product with a few people for free. Think about selling after you know it helps.</p>
<h3>What tools do I need?</h3>
<p>Claude for the draft, and a free tool like Canva or Google Docs for the pages.</p>

<h2>Where to go next</h2>
<p>If you want help choosing, my free <a href="/pivot-to-what/">Pivot to What?</a> guide shows ten simple business ideas and how to match one to you. And the free guide below walks you through building your first product with AI.</p>
`,
  },
  {
    slug: "how-to-sell-a-digital-product-made-with-ai",
    title: "How to Sell a Digital Product Made With AI (Honestly)",
    desc: "A plain, honest guide to sharing and selling your first digital product made with AI: testing it first, where to put it, what to say, and what not to promise.",
    date: "2027-01-08",
    tag: "DIGITAL PRODUCTS",
    crumb: "Digital products",
    minutes: 10,
    lede: "Making the product is half the work. Sharing it is the other half. Here is a calm, honest way to put your first digital product in front of people, with no hype.",
    body: `
<h2>First, be honest about AI</h2>
<p>Many people wonder whether it is okay to sell something made with AI help. Here is how I think about it: what matters is whether the product is useful, true and yours.</p>
<p>If you used AI for a first draft, then read it, fixed it, added your real stories and checked the facts, you made a real product. If you pasted raw AI text and posted it, you did not. Do the work. Read everything. Make it yours.</p>
<p>Also check the rules of any place where you sell. Some have their own rules about AI-assisted work, and the rules change. Read them before you list anything.</p>

<h2>Step 1: Test it for free first</h2>
<p>Before you ask anyone for money, give your product to a few real people. Three to five is enough.</p>
<p>Ask them:</p>
<ul>
<li>What helped you most?</li>
<li>What was confusing?</li>
<li>Is there anything missing?</li>
<li>Would you tell a friend about it?</li>
</ul>
<p>Fix what they tell you. Then you know it works. This one step saves most beginners from a lot of disappointment.</p>

<h2>Step 2: Write a clear one-sentence promise</h2>
<p>Say what the product does, in plain words. Not what the reader will earn. What they will be able to do.</p>
<div class="prompt">
Help me write 5 one-sentence descriptions of my product. My product is: [what it is]. It is for: [my one person]. It helps them: [what they can do after using it]. Rules: plain words, no hype, no income promises, no claims I cannot prove.
</div>
<p>Pick the one that sounds most like you. Read it to a friend. If they understand it right away, it is good.</p>

<h2>Step 3: Write a simple page</h2>
<p>A simple page has these parts, in order:</p>
<ol>
<li><b>Who it is for.</b> Name the person and their problem.</li>
<li><b>What is inside.</b> A short list.</li>
<li><b>Why you made it.</b> Your real story, in two or three sentences.</li>
<li><b>What it is not.</b> Be clear about limits. It builds trust.</li>
<li><b>How to get it.</b> One clear button or link.</li>
</ol>
<div class="prompt">
Write a simple sales page for my product using only the facts below. Parts: who it is for, what is inside, why I made it, what it is not, how to get it. Use short sentences and a warm tone. Do not invent reviews, results, numbers or deadlines. Facts: [paste your facts].
</div>
<p>Never let the AI make up testimonials, numbers or "only 3 left" pressure. Only use what is real.</p>

<h2>Step 4: Choose a simple place to share it</h2>
<p>You can start with one of these:</p>
<ul>
<li><b>Your own link.</b> A page of your own with a payment link.</li>
<li><b>A marketplace.</b> A site where people already shop for digital products.</li>
<li><b>Your email list.</b> People who already asked to hear from you.</li>
<li><b>A free community.</b> Share something helpful first, and mention your product only where allowed.</li>
</ul>
<p>Pick one. Learn it well before adding another. Check each place's current fees and rules yourself, since they change.</p>

<h2>Step 5: Share it kindly, in small ways</h2>
<p>You do not need to shout. Try this simple rhythm each week:</p>
<ul>
<li>Share a helpful tip from the product.</li>
<li>Share a true story about why you made it.</li>
<li>Answer a question someone asked.</li>
<li>Once a week, say where they can get the full product.</li>
</ul>
<p>Help first. Mention the product second. People remember who helped them.</p>

<h2>What not to promise</h2>
<ul>
<li><b>Do not promise income.</b> Not a number, not a hint.</li>
<li><b>Do not promise speed.</b> "In 7 days" can mislead. Say what the steps are, not what the result will be.</li>
<li><b>Do not use fake proof.</b> No made-up reviews, people or screenshots.</li>
<li><b>Do not pressure.</b> No fake countdowns. A fair offer can wait.</li>
</ul>

<h2>Be ready for the quiet start</h2>
<p>Many first products sell slowly, and some do not sell at all. That is not a sign you failed. It tells you what to change. Look at it this way: you made something real, you learned how to share it, and your next one will be better. I cannot promise sales, and no honest person can.</p>

<h2>Common mistakes</h2>
<ul>
<li><b>Selling before testing.</b> Test it with real people first.</li>
<li><b>Using vague words.</b> Say exactly what it is.</li>
<li><b>Hiding that it is a small product.</b> Small is fine. Be clear.</li>
<li><b>Posting once and stopping.</b> Share a little each week.</li>
<li><b>Ignoring feedback.</b> It is the fastest way to improve.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Do I have to say it was made with AI?</h3>
<p>Be honest if someone asks, and follow the rules of where you sell. Many creators mention it. The important part is that the product is useful, true and checked by you.</p>
<h3>How much should I charge?</h3>
<p>Look at similar products and think about the help it gives. Start modest while you learn. I will not give you a number, since it depends on your product.</p>
<h3>Do I need a business license?</h3>
<p>Rules depend on where you live. Check with your local government or an accountant. I am not a lawyer or an accountant.</p>
<h3>What if nobody buys?</h3>
<p>Ask a few people why. Improve the page or the product. Try again. Small tries teach you a lot.</p>

<h2>Where to go next</h2>
<p>If you have not made your product yet, start with <a href="/blog/ai-digital-products-you-can-make-this-week/">AI Digital Products You Can Make This Week</a>. And if you want the whole path, from idea to a first small product, the free guide below shows it step by step.</p>
`,
  },
  {
    slug: "how-to-run-a-one-person-business-with-ai",
    title: "How to Run a One-Person Business With AI: A Calm Daily Routine",
    desc: "A simple daily and weekly routine for running a one-person online business with AI helpers, so you stay calm, avoid burnout and still get the important work done.",
    date: "2027-01-11",
    tag: "ONE-PERSON BUSINESS",
    crumb: "One-person business",
    minutes: 10,
    lede: "A one-person business can turn into a seven-day job if you are not careful. Here is the calm routine I use, with AI helpers carrying the heavy parts.",
    body: `
<h2>Why a routine matters</h2>
<p>I ran a marketing agency for seven years on 80-hour weeks. I burned out and ended up in the ICU. When I rebuilt my business, I did it differently. I built it to run calmly, with AI helpers doing the first draft of most of the work.</p>
<p>A routine is what keeps it calm. It tells you what to do, and just as important, when to stop.</p>
<p>This is my approach, not a promise of your results. Your work, your pace and your reader will shape yours.</p>

<h2>The idea behind it</h2>
<p>I think of the work in two parts. AI helpers do the first draft. I do the checking and the heart. That is how I keep my days short. If you want the idea in detail, see <a href="/blog/how-i-run-my-business-with-claude/">How I Run My Business With Claude</a>.</p>

<h2>A calm daily routine (about 2 hours)</h2>
<p>This is a starting point. Make it smaller if you have a job or other things going on. Even 20 minutes a day counts.</p>
<h3>Part 1: Look at the day (10 minutes)</h3>
<p>Open your plan. Choose the 3 most important things for today. Not ten. Three.</p>
<div class="prompt">
Here is my to-do list: [paste]. I have [number] hours today. Pick the 3 most important tasks, put the hardest first, and tell me what can wait until tomorrow. Keep it short.
</div>
<h3>Part 2: Make something (45 minutes)</h3>
<p>This is your main work. A post, a guide section, an email. Let your AI helper write the first draft from your notes, then you read and fix it.</p>
<h3>Part 3: Help people (30 minutes)</h3>
<p>Answer comments, messages and emails. Let an AI helper draft replies to common questions. You read each one before it goes out.</p>
<h3>Part 4: Check and improve (20 minutes)</h3>
<p>Read what your helpers made. Fix anything that does not sound like you. Tell the helper what to change so it does better next time.</p>
<h3>Part 5: Stop (5 minutes)</h3>
<p>Write one line: what you finished and what tomorrow's first task is. Then close the laptop. Stopping is part of the plan.</p>

<h2>A simple weekly routine</h2>
<ul>
<li><b>Monday: Plan.</b> Plan the week's posts and tasks (see <a href="/blog/how-to-write-a-week-of-social-media-posts-with-ai/">How to Write a Week of Social Media Posts With AI</a>).</li>
<li><b>Tuesday to Thursday: Make.</b> Create what you planned.</li>
<li><b>Friday: Look back.</b> What worked? What did people ask? What will you change?</li>
<li><b>Weekend: Rest.</b> Really. A tired owner makes poor choices.</li>
</ul>
<p>Ask Claude to help with Friday:</p>
<div class="prompt">
Here is what I did this week and what happened: [notes]. Tell me 3 things that seem to be working, 3 things to change, and one small thing to try next week. Keep it honest and simple. Do not guess at numbers I did not give you.
</div>

<h2>Which helpers to build first</h2>
<p>You do not need thirteen. Start with these three:</p>
<ol>
<li><b>The first-draft writer.</b> Turns your notes into drafts.</li>
<li><b>The editor.</b> Makes your writing clear and in your voice.</li>
<li><b>The planner.</b> Builds your day and your week.</li>
</ol>
<p>See <a href="/blog/how-to-build-your-first-ai-employee-in-30-minutes/">How to Build Your First AI Employee in 30 Minutes</a> to set up the first one, and <a href="/blog/ai-employee-examples-10-jobs/">AI Employee Examples</a> for more.</p>

<h2>Protect your energy</h2>
<ul>
<li><b>Set work hours.</b> Pick a start and a stop time and keep them.</li>
<li><b>Do the hardest task first.</b> Your energy is best early.</li>
<li><b>Take real breaks.</b> Walk. Eat lunch away from the screen.</li>
<li><b>Say no to shiny new things.</b> One project at a time.</li>
<li><b>Listen to your body.</b> I learned this the hard way. If you feel run down, rest.</li>
</ul>

<h2>Keep it safe and honest</h2>
<ul>
<li><b>Read everything before it goes out.</b> The AI drafts. You approve.</li>
<li><b>Keep private details out of chats.</b> No passwords or bank details.</li>
<li><b>No made-up stories or income claims.</b> Only what is true.</li>
<li><b>Keep records.</b> Save your helper setups in one document.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><b>Trying to do everything every day.</b> Three important things is enough.</li>
<li><b>No stopping time.</b> Without one, work fills your whole day.</li>
<li><b>Building too many helpers at once.</b> Add one at a time.</li>
<li><b>Comparing yourself to others.</b> Your pace is yours.</li>
<li><b>Skipping the weekly look back.</b> It is how you improve.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Can I do this with a full-time job?</h3>
<p>Yes. Try 20 to 30 minutes a day. Keep the same three parts: plan, make, stop.</p>
<h3>Do I have to show my face?</h3>
<p>No. I run my business with no face on camera.</p>
<h3>How long until I see results?</h3>
<p>It varies, and I cannot promise anything. Think in months, not days, and judge by what you learn each week.</p>
<h3>Do I need paid tools?</h3>
<p>You can start with free ones. Add paid tools only when you are sure they help.</p>

<h2>Where to go next</h2>
<p>If you want the whole system in order, with the exact steps I use, start with the free guide below. And if you like to learn with others, you are welcome in the free community.</p>
`,
  },
];
