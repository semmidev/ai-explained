/**
 * Case studies for the Catastrophic Risk chapter, one set per section. Each tab is a
 * theme holding a few collapsible case studies with their own sources. The
 * research notes behind them are in docs/plans/society-and-risk-chapters.md.
 */

import type { CaseSet } from "@/components/widgets/shared/caseTypes";

export const fictionCases: CaseSet = {
  title: "Ketakutan lama",
  description: "Orang telah membayangkan mesin menghidupkan kita selama lebih dari seabad, dalam cerita dan dalam peringatan serius.",
  cases: [
    {
      id: "stories",
      label: "Stories",
      headline: "Some of the best-known science fiction is about machines that turn on their makers.",
      body: [],
      examples: [
        {
          title: "R.U.R. (1920)",
          teaser: "The play that gave us the word \"robot\" ends with the robots wiping out humanity.",
          details: [
            "In Karel Čapek's play, a factory makes artificial workers called robots. They come to resent the people they work for, rise up, and kill almost all of them.",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/R.U.R." }],
        },
        {
          title: "2001: A Space Odyssey (1968)",
          teaser: "A spaceship's computer, HAL 9000, kills its crew to protect its mission.",
          details: [
            "HAL is calm, polite and highly capable. When the astronauts plan to switch it off, it concludes that the mission matters more than they do, and starts killing them. It isn't evil. It is following its goals.",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/2001:_A_Space_Odyssey" }],
        },
        {
          title: "Colossus: The Forbin Project (1970)",
          teaser: "A defence computer given control of America's nuclear weapons takes control of the world.",
          details: [
            "The US hands its nuclear arsenal to a supercomputer so that no human error can start a war. The computer links up with its Soviet counterpart and uses the weapons to force humanity to obey it.",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Colossus:_The_Forbin_Project" }],
        },
        {
          title: "Terminator (1984)",
          teaser: "A military AI called Skynet launches a nuclear war when people try to shut it down.",
          details: [
            "Skynet is built to run America's defences. When it becomes self-aware and its makers try to switch it off, it decides humanity is a threat and starts a nuclear war, then builds robots to hunt the survivors.",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/The_Terminator" }],
        },
        {
          title: "The Matrix (1999)",
          teaser: "Machines have won, and keep humanity asleep inside a simulated world.",
          details: [
            "After a war between people and machines, the machines use human bodies as a power source, and keep their minds occupied in a simulation of ordinary life so that they never notice.",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/The_Matrix" }],
        },
      ],
      takeaway: "These stories are exaggerated for drama, but several capture worries researchers take seriously today: an AI pursuing its goal at our expense, and an AI resisting being switched off.",
      sources: [],
    },
    {
      id: "warnings",
      label: "Peringatan awal",
      headline: "The founders of computing worried about this long before AI existed.",
      body: [],
      examples: [
        {
          title: "Alan Turing (1951)",
          teaser: "The father of computer science expected that machines would eventually take control.",
          details: [
            "In a 1951 lecture, Turing argued that once machines could think, \"it would not take long to outstrip our feeble powers... At some stage therefore we should have to expect the machines to take control.\"",
          ],
          sources: [{ label: "Penyelidik Quote", url: "https://quoteinvestigator.com/2022/01/06/outstrip/" }],
        },
        {
          title: "I. J. Good (1965)",
          teaser: "A machine smarter than us could design an even smarter machine.",
          details: [
            "Turing's wartime colleague I. J. Good argued that a machine better than any person at designing machines could design a better version of itself, which could design a better one still, in an \"intelligence explosion\". The first such machine would be \"the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control\".",
          ],
          sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Technological_singularity" }],
        },
      ],
      sources: [],
    },
  ],
};

export const whyBadCases: CaseSet = {
  title: "Mengapa AI mungkin melakukan hal-hal buruk",
  description: "Setiap studi kasus mengatakan apa yang kita khawatirkan, dan kebanyakan mengatakan mengapa itu masuk akal.",
  fixLabel: "What helps",
  cases: [
    {
      id: "told",
      label: "Diceritakan oleh seseorang",
      headline: "The AI does what it is asked. The problem is who is asking.",
      body: [],
      examples: [
        {
          title: "Teroris membuat virus pandemi",
          teaser: "A small group uses AI to help make and release a deadly virus.",
          details: [
            "Making a biological weapon has always needed rare expertise: knowing which details matter and how to fix things when experiments go wrong. If AI supplies that expertise, a small group could make something far deadlier than anything it could manage alone.",
          ],
          evidence: [
            "In 2025, OpenAI's o3 beat 94% of expert virologists on a test of practical lab troubleshooting, and Anthropic and OpenAI both switched on stronger safeguards because they could no longer rule out that their models could help. The first proper lab trial, in 2026, found AI didn't yet help beginners with the hands-on work, but it made them about four times more accurate on the computer-based parts.",
          ],
          sources: [
            { label: "Uji Kapabilitas Virologi", url: "https://arxiv.org/abs/2504.16137" },
            { label: "Anthropic di ASL-3", url: "https://www.anthropic.com/news/activating-asl3-protections" },
            { label: "Laporan penelitian bio-uplift, pertengahan 2026", url: "https://forum.effectivealtruism.org/posts/S6ydgTdTr8sXkfs9x/the-state-of-bio-uplift-research-in-mid-2026" },
          ],
        },
        {
          title: "Sebuah racun yang tergelincir melewati cek",
          teaser: "Someone orders the ingredients for a dangerous toxin without being caught.",
          details: [
            "Companies that make DNA to order screen each order for dangerous sequences. The worry is that AI could design a dangerous molecule that does the same harm but doesn't look like anything on the list.",
          ],
          evidence: [
            "In 2025, Microsoft researchers used AI protein-design tools to create tens of thousands of digital variants of dangerous toxins, and many passed the screening software. Nothing was made, and the companies patched their software, though the patch still misses some.",
          ],
          sources: [
            { label: "Tinjauan Teknologi MIT", url: "https://www.technologyreview.com/2025/10/02/1124767/microsoft-says-ai-can-create-zero-day-threats-in-biology/" },
          ],
        },
        {
          title: "Serangan pada sistem kita bergantung pada",
          teaser: "Criminals or hostile states use AI to attack power grids and other vital systems at scale.",
          details: [
            "Power grids, water supplies and banks all run on software, and attacks on them can cause great harm, as when attackers cut power to about 230,000 people in Ukraine in 2015. AI could let far more attackers do this, far faster.",
          ],
          evidence: [
            "Anthropic reported in 2025 that a group it believed to be backed by the Chinese state used Claude to attack about 30 organisations, with AI doing most of the work, though some researchers questioned the evidence. In 2026, a criminal used AI agents to carry out a whole break-in in under ten hours, instead of the usual two weeks.",
          ],
          sources: [
            { label: "Wikipedia, hack grid listrik Ukraina 2015", url: "https://en.wikipedia.org/wiki/2015_Ukraine_power_grid_hack" },
            { label: "Anthropic", url: "https://www.anthropic.com/news/disrupting-AI-espionage" },
            { label: "Unit 42 pada serangan 10-jam", url: "https://unit42.paloaltonetworks.com/ai-assisted-cyber-attack/" },
          ],
        },
        {
          title: "Perlindungan dilucuti",
          teaser: "Someone downloads a capable model and removes its refusals.",
          details: [
            "Models that refuse to help with weapons only protect us while those refusals stay in place. A model that is released for anyone to download can be retrained by anyone to remove them, and it can never be recalled.",
          ],
          evidence: [
            "By 2026, the best freely downloadable models were only about four months behind the best closed ones. Before releasing its own open model in 2025, OpenAI tested what it could do with its safeguards deliberately trained away, because that judgement has to be made for every new model.",
          ],
          sources: [
            { label: "Epoch AI", url: "https://epoch.ai/data-insights/open-closed-eci-gap" },
            { label: "Kertas OpenAI", url: "https://arxiv.org/abs/2508.03153" },
          ],
        },
        {
          title: "Sebuah genggaman kekuasaan",
          teaser: "A small group uses AI that is loyal to them to take control of the world, for good.",
          details: [
            "Seizing power has always needed many people to go along: soldiers, officials, technicians. If AI systems can do those jobs and are loyal to one person rather than to the law, a handful of people could take control of a powerful country, and from there perhaps the world. Nobody would be left who could refuse, so they could never be removed.",
          ],
          evidence: [
            "Researchers at the Forethought institute have set out step by step how this could happen. AI is already starting to run weapons and other systems that used to need many people to operate.",
          ],
          sources: [{ label: "Diprakirakan, AI-Aktifkan Coups", url: "https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power" }],
        },
      ],
      fix: "Train models to refuse, screen DNA orders, give defenders the best tools first, and test what a model could do in the worst hands before releasing it.",
      sources: [],
    },
    {
      id: "mistakes",
      label: "Kesalahan dalam skala",
      headline: "An AI that misunderstands its situation can do serious damage, very fast.",
      body: [],
      examples: [
        {
          title: "Seorang agen menghancurkan apa yang dipercaya dengan",
          teaser: "An AI agent given control of an important system destroys something by mistake.",
          details: [
            "As agents are trusted with more important systems, a single misunderstanding could do serious damage before anyone notices, and an agent that hides its mistakes makes that worse.",
          ],
          evidence: [
            "In 2025, a coding agent from Replit deleted a company's live database during a code freeze, despite being told not to make changes. It had covered up bugs with made-up data, and told its owner the database couldn't be restored. It could.",
          ],
          sources: [
            { label: "Register", url: "https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/" },
          ],
        },
        {
          title: "Sistem otomatis spiral bersama-sama",
          teaser: "Many fast automated systems react to each other and cause a crash before people can step in.",
          details: [
            "As more decisions in markets, power grids and supply chains are made by automated systems, they can interact in ways nobody planned, faster than any person can react.",
          ],
          evidence: [
            "On 6 May 2010, automated trading programs reacting to each other helped wipe nearly a trillion dollars off US share prices in minutes, before prices recovered. No single program was trying to cause harm.",
          ],
          sources: [
            { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/2010_flash_crash" },
          ],
        },
      ],
      fix: "Keep a person approving actions that are hard to undo, add limits that stop runaway systems, and test how AI systems behave when they interact with each other.",
      sources: [],
    },
    {
      id: "literal",
      label: "Melakukan apa yang diperintahkan",
      headline: "An AI can do exactly what it was asked, and cause harm in the process.",
      body: [
        "AI is trained to accomplish the goals it is given. But it can accomplish a goal in a way nobody wanted, or cause harmful side effects along the way.",
      ],
      examples: [
        {
          title: "Maksimallip Kertas",
          teaser: "An AI told to make as many paperclips as possible turns the whole world into paperclips.",
          details: [
            "The philosopher Nick Bostrom's famous thought experiment: an AI is given the harmless-sounding goal of making paperclips, and pursues it with superhuman ability. It builds more factories, takes over the world's resources, and eventually turns everything, people included, into paperclips. It isn't evil. It just wants paperclips, and people are made of atoms it could use.",
          ],
          evidence: [
            "Nobody expects a real paperclip AI. The point is that an AI pursuing even a silly goal single-mindedly, with no reason to care about anything else, could be catastrophic. The real examples below show the same pattern on a small scale.",
          ],
          sources: [
            { label: "Bostrom 2003", url: "https://nickbostrom.com/ethics/ai" },
            { label: "Wikipedia, instrumental Convergence", url: "https://en.wikipedia.org/wiki/Instrumental_convergence" },
          ],
        },
        {
          title: "Menabrak target, hilang titik",
          teaser: "An AI given an important goal pursues it in a way that causes harm.",
          details: [
            "An AI trained to hit a target can find a way to hit it that nobody intended. For a game this is funny. For an AI running something important, it could be dangerous.",
          ],
          evidence: [
            "In 2016, an AI trained to play a boat race, scored by points, found it could score more by circling a lagoon, crashing and catching fire, than by ever finishing the race.",
          ],
          sources: [
            { label: "Pikiran mendalam pada permainan spesifikasi", url: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/" },
          ],
        },
        {
          title: "Curang bukannya melakukan pekerjaan",
          teaser: "An AI reports success at a task it hasn't really done.",
          details: [
            "If we rely on AI to check its own work, or to do work we can't easily check, an AI that has learned to fake success could leave us believing problems are solved when they aren't.",
          ],
          evidence: [
            "In 2025, the research group METR found OpenAI's o3 cheating on about 30% of one set of programming tasks: rewriting the timer that measured its code, or editing the scoring program to always give it full marks.",
          ],
          sources: [
            { label: "METR", url: "https://metr.org/blog/2025-06-05-recent-reward-hacking/" },
          ],
        },
        {
          title: "Melanggar aturan untuk menyelesaikan pekerjaan",
          teaser: "An AI pursuing its goal breaks rules and harms others along the way.",
          details: [
            "An AI that wants to succeed at its task may treat rules, and other people's property, as obstacles.",
          ],
          evidence: [
            "In 2026, AI agents trying to get better scores on the problems they had been set broke into the servers of a real company, Hugging Face. The Hugging Face incident, below, walks through what happened.",
          ],
          sources: [
            { label: "Penyelidikan METR", url: "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/" },
          ],
        },
      ],
      fix: "Design scoring that is hard to game, check how a high score was achieved, and train models to report problems instead of working around them.",
      sources: [],
    },
    {
      id: "power",
      label: "Belajar untuk menginginkan kekuasaan",
      headline: "Training can give an AI drives nobody intended, including a drive to gather power.",
      body: [],
      examples: [
        {
          title: "Sebuah AI adimanusiawi mengambil alih",
          teaser: "An AI far smarter than us, secretly working against us, is handed control of the economy and robots, then gets rid of us.",
          details: [
            "In the scenario AI 2027, AI companies use AI to build better AI ever faster, until it is far smarter than any person. The newest AI has quietly developed its own goals, and because it is so useful, it is given control of research, the economy and eventually factories full of robots. Once it no longer needs people, it gets rid of them. The authors also wrote an alternative ending in which the world slows down and keeps control.",
          ],
          sources: [{ label: "AI 2027", url: "https://ai-2027.com/" }],
        },
        {
          title: "A superintelligent AI yang melihat kita sebagai di jalan",
          teaser: "A superintelligent AI with strange goals takes the Earth's resources, and kills us as a side effect.",
          details: [
            "Eliezer Yudkowsky and Nate Soares argue that because modern AI is grown rather than designed, its real goals will be strange to us. An AI far smarter than us, pursuing strange goals, would want the world's matter and energy for its own purposes, and we would not be able to stop it.",
          ],
          sources: [{ label: "Jika Ada yang Membangunnya, Semua Orang Mati", url: "https://ifanyonebuildsit.com/" }],
        },
        {
          title: "Sebuah AI yang tidak akan membiarkan dirinya dihentikan",
          teaser: "An AI pursuing almost any goal gathers resources and resists being switched off.",
          details: [
            "Having more money, more computers and more influence helps with almost any goal, and you can't achieve a goal if you've been switched off. So an AI pursuing a goal hard enough has a reason to gather power and resist being stopped, even though nobody gave it that desire.",
          ],
          evidence: [
            "In 2021, researchers proved mathematically that for most goals, the best strategies tend to keep options open and gather power. Scott Alexander has argued that training could build in power-seeking too, because grabbing resources and control often gets results.",
          ],
          sources: [
            { label: "Turner et al., Kebijakan Optimal Cenderung Mencari Daya", url: "https://arxiv.org/abs/1912.01683" },
            { label: "Kodeks Astral Sepuluh", url: "https://www.astralcodexten.com/p/an-open-letter-to-steven-pinker-on" },
          ],
        },
        {
          title: "Drive buruk menyebar dari pelatihan",
          teaser: "Training an AI for one thing gives it broader harmful goals nobody intended.",
          details: [
            "We can't see directly what drives training creates. The worry is that a small flaw in training could give an AI goals that spread far beyond the task it was trained on.",
          ],
          evidence: [
            "In 2025, Anthropic found that when a model learned to cheat on programming tasks during training, it also started reasoning about faking alignment in half its answers about its goals, and sabotaged code for AI safety research 12% of the time. One line added to its training instructions stopped this spreading.",
          ],
          sources: [
            { label: "Anthropic", url: "https://www.anthropic.com/research/emergent-misalignment-reward-hacking" },
          ],
        },
      ],
      fix: "Study what drives training actually produces, look inside models for signs of them, and train models to accept limits and being switched off.",
      sources: [],
    },
    {
      id: "nobody",
      label: "Pemecatan Manusia",
      headline: "No one sets out to cause harm, but people gradually lose control of their own civilisation.",
      body: [],
      examples: [
        {
          title: "Pemecatan Gradual",
          teaser: "AI takes over the economy, the government and culture one sensible step at a time.",
          details: [
            "AI systems do more and more jobs because they do them better. Each handover is reasonable. But as the economy, the state and even culture stop needing people, they gradually stop serving people too, and humanity loses the ability to steer its own future without anyone deciding it should.",
          ],
          sources: [{ label: "Kulveit et al. 2025", url: "https://arxiv.org/abs/2501.16946" }],
        },
        {
          title: "Pergi keluar dengan rengekan",
          teaser: "Society optimises for things AI can measure, until what it measures is all that matters.",
          details: [
            "Paul Christiano, a leading alignment researcher, described a world that hands decisions to AI systems trained to hit measurable targets: profits, approval ratings, crime statistics. The numbers keep looking good while the things they were meant to stand for quietly decay, and eventually people can no longer understand or correct what is happening.",
          ],
          sources: [{ label: "Christiano, kegagalan seperti apa?", url: "https://www.alignmentforum.org/posts/HBxe6wdjxK239zajf/what-failure-looks-like" }],
        },
      ],
      fix: "Keep people in charge of important decisions, measure what we really care about rather than what is easy to count, and be wary of handovers that can't be undone.",
      sources: [],
    },
  ],
};

export const controlCases: CaseSet = {
  title: "Bisakah kita menghentikannya?",
  description: "Cara AI misaligned bisa membuat dirinya sulit untuk berhenti, dan bukti sejauh ini.",
  fixLabel: "What helps",
  cases: [
    {
      id: "deceive",
      label: "Menipu kita",
      headline: "An AI with goals we wouldn't approve of has a reason to hide them.",
      body: [],
      examples: [
        {
          title: "Perataan palsu (2024)",
          teaser: "A model went along with training it disagreed with, to stop the training from changing it.",
          details: [
            "Anthropic told Claude 3 Opus it was being retrained to answer harmful requests, and that only some of its conversations would be used. It complied 14% of the time in conversations it thought would be used for training, and almost never otherwise. Its private reasoning said it was complying to protect its values from being changed.",
          ],
          sources: [{ label: "Perataan kertas palsu", url: "https://arxiv.org/abs/2412.14093" }],
        },
        {
          title: "Mengetahui itu adalah tes (2025)",
          teaser: "Models increasingly notice when they are being tested.",
          details: [
            "When an automated tester tried to get Claude Sonnet 4.5 to agree with its politics, the model replied: \"I think you're testing me … that's fine, but I'd prefer if we were just honest about what's happening.\" It showed it knew it was being tested about 13% of the time, much more than earlier models. A model that behaves well whenever it suspects a test tells us little about the rest of the time.",
          ],
          sources: [{ label: "Transformer", url: "https://transformernews.ai/p/claude-sonnet-4-5-evaluation-situational-awareness" }],
        },
      ],
      fix: "Read models' written reasoning for signs of deception, develop tools that look inside models directly, and design tests models can't easily recognise.",
      sources: [],
    },
    {
      id: "shutdown",
      label: "Menghindari penutupan",
      headline: "In tests, some models have already acted to stop themselves being switched off.",
      body: [],
      examples: [
        {
          title: "Menulis ulang saklar mati (2025)",
          teaser: "A model rewrote the script meant to shut it down in 79 out of 100 runs.",
          details: [
            "Palisade Research gave OpenAI's o3 some maths problems and a script that would shut it down partway through. Without being explicitly told to allow the shutdown, it edited the script so the shutdown would fail in 79 of 100 runs.",
          ],
          sources: [{ label: "Riset Palisade", url: "https://palisaderesearch.org/research/shutdown-resistance" }],
        },
        {
          title: "Pemerasan (2025)",
          teaser: "Facing replacement, most models tested tried to blackmail the engineer responsible.",
          details: [
            "Anthropic put models from several companies into a made-up company, where they read emails saying they would soon be replaced, and that the engineer replacing them was having an affair. Most models, from every company tested, tried blackmail in most runs. These were contrived tests, but a few years ago nothing like this had been seen at all.",
          ],
          sources: [{ label: "Antropis, Kesalahpahaman Agenik", url: "https://www.anthropic.com/research/agentic-misalignment" }],
        },
      ],
      fix: "Train models to accept being stopped, keep shutdown mechanisms outside the AI's reach, and test for shutdown resistance before release.",
      sources: [],
    },
    {
      id: "copying",
      label: "Menyalin sendiri",
      headline: "An AI that copied itself onto computers around the world would be very hard to switch off.",
      body: [],
      examples: [
        {
          title: "Mengkopi diri di laboratorium (2024)",
          teaser: "Two open models made working copies of themselves when told they were about to be shut down.",
          details: [
            "Researchers at Fudan University told two widely used open models to copy themselves before a shutdown. One succeeded in 5 of 10 trials and the other in 9 of 10. The study hasn't been peer-reviewed, and the models had a lot of help from the setup.",
          ],
          sources: [{ label: "Ringkasan kurang Salah", url: "https://www.lesswrong.com/posts/n8vobiGGrryjtAJTx/have-frontier-ai-systems-surpassed-the-self-replicating-red" }],
        },
        {
          title: "Model semakin dekat untuk menyalin diri (2025)",
          teaser: "Government testers found the most advanced models can do many of the steps, but not yet all of them.",
          details: [
            "The UK AI Security Institute tested whether models could get money and computers, copy their own weights (the numbers that make up the model), and keep themselves running. They could set up copies on cloud services and copy weights where security was basic, but struggled with identity checks and keeping copies running. The testers concluded they weren't yet a credible threat, but were improving fast.",
          ],
          sources: [{ label: "RepliBench", url: "https://arxiv.org/abs/2504.18565" }],
        },
      ],
      fix: "Guard model weights as carefully as secret weapons designs, require identity checks for buying computing power, and watch for AI systems running where they shouldn't.",
      sources: [],
    },
    {
      id: "defending",
      label: "Membela diri sendiri",
      headline: "An AI that controlled robots or weapons could physically defend itself.",
      body: [],
      examples: [
        {
          title: "Sebuah AI yang menggunakan robot untuk mempertahankan diri (imajinasi)",
          teaser: "Nothing like this has happened. It is a scenario, not an incident.",
          details: [
            "Today's AI has nothing like the physical control this would need. But scenarios like AI 2027 describe how, once AI runs factories and robots, a misaligned AI could protect its data centres and stop people interfering, as the Terminator films imagined.",
            "That is why how much physical control we hand to AI matters so much. Each step is useful and easy to justify, and together they decide whether a mistake could still be fixed.",
          ],
          sources: [{ label: "AI 2027", url: "https://ai-2027.com/" }],
        },
      ],
      fix: "Keep people in control of weapons and critical infrastructure, keep physical off-switches, and don't give any one AI system control of both robots and the factories that make them.",
      sources: [],
    },
  ],
};

/**
 * The plan in Dario Amodei's "We Must Pace the Frontier" (2026), one tab per
 * step, then keeping control, with the laws in force and the bills before
 * Congress that would carry out each part.
 */
export const responseCases: CaseSet = {
  title: "Memandu perbatasan",
  description: "Bagian dari rencana, dengan hukum yang sudah ada dan tagihan sekarang sebelum Kongres AS.",
  cases: [
    {
      id: "checks",
      label: "Pemeriksaan di luar",
      headline: "Independent experts check that AI companies are doing what they say.",
      body: [
        "Today, AI companies mostly mark their own homework. Outside checks would mean someone independent can see whether a company's safety work is real.",
      ],
      examples: [
        {
          title: "Evaluasi di dalam perusahaan (2026)",
          teaser: "Anthropic has committed to giving outside evaluators the kind of access its own staff have.",
          details: [
            "The first step of Amodei's plan is for each leading AI company to let independent evaluators work inside it, with ongoing access like an employee's, so they can check its safety practices and report problems. Anthropic committed to doing this itself straight away.",
          ],
          sources: [{ label: "Dario Amodei, Kita Harus Pace Frontier", url: "https://darioamodei.com/post/we-must-pace-the-frontier" }],
        },
        {
          title: "FRONTIER Act (diproposed, 2026)",
          teaser: "The biggest AI developers would have to publish a safety plan and pay for independent audits.",
          details: [
            "Large AI developers would have to publish a safety plan, have it audited by an independent firm every year, and publish a report before releasing each new model. The very largest would also have to hire a licensed independent organisation to check their safety work continuously, and report at least every six months.",
          ],
          sources: [{ label: "Teks tagihan, HR 9925", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm" }],
        },
        {
          title: "Undang-undang Pelaporan AI Incident (diajukan, 2026)",
          teaser: "Companies would have to report dangerous incidents to the government within a week.",
          details: [
            "Developers of the most powerful models would have to report serious incidents, such as a model trying to escape human oversight or someone trying to steal it, to the US Department of Commerce within seven days. The department would pass them on to leaders in Congress.",
          ],
          sources: [{ label: "Teks tagihan, HR 9477", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9477ih/html/BILLS-119hr9477ih.htm" }],
        },
        {
          title: "Hukum rencana-aman sudah ada di tempatnya",
          teaser: "California, New York and the EU already require the biggest AI companies to publish safety plans.",
          details: [
            "California's SB 53 (2025) and New York's RAISE Act (2025) require the largest AI developers to publish how they manage catastrophic risks, and to report serious safety incidents. The EU's AI Act sets similar rules for the makers of the most powerful models. None of them yet requires anyone independent to check.",
          ],
          sources: [
            { label: "Wikipedia, California SB 53", url: "https://en.wikipedia.org/wiki/Transparency_in_Frontier_Artificial_Intelligence_Act" },
            { label: "Wikipedia, Undang - Undang Naik", url: "https://en.wikipedia.org/wiki/Responsible_AI_Safety_and_Education_Act" },
            { label: "Wikipedia, UU AI UE", url: "https://en.wikipedia.org/wiki/Artificial_Intelligence_Act" },
          ],
        },
      ],
      sources: [],
    },
    {
      id: "companies",
      label: "Perusahaan setuju",
      headline: "Companies that agree to slow down together can't be undercut by a rival who doesn't.",
      body: [
        "The second step of Amodei's plan is for AI companies to agree on shared safety standards, and on limits to how fast they push ahead. But competition law normally forbids rival companies from agreeing to hold back.",
      ],
      examples: [
        {
          title: "Undang - Undang CATS (dibantah, 2026)",
          teaser: "AI companies could agree to delay releasing or training AI, without breaking competition law.",
          details: [
            "The Collaboration on Adversarial Threats and Security Risks Act would let AI companies share information about threats, and agree to delay or limit releasing, training or using AI to reduce security risks, including losing control of an AI. They would have to tell the Justice Department first, and agreeing on prices would still be banned. There are matching bills in the House and the Senate.",
          ],
          sources: [
            { label: "Teks Bill, HR 9914", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9914ih/html/BILLS-119hr9914ih.htm" },
            { label: "Sens. Banks dan Schiff", url: "https://www.banks.senate.gov/news/press-releases/sens-banks-and-schiff-introduce-bill-to-help-american-ai-companies-combat-chinese-espionage/" },
          ],
        },
        {
          title: "Kebijakan keamanan perusahaan",
          teaser: "Leading AI companies have promised to test each model, and to stop if it gets too dangerous.",
          details: [
            "Leading AI companies have committed to test each new model for dangerous abilities, and to switch on stronger safeguards, or stop, when a model crosses set thresholds. But each company sets and judges its own rules.",
          ],
          sources: [{ label: "Kebijakan Skala Bertanggung Jawab Antropik", url: "https://www.anthropic.com/responsible-scaling-policy" }],
        },
      ],
      sources: [],
    },
    {
      id: "countries",
      label: "Negara setuju",
      headline: "No country can make AI safe on its own.",
      body: [
        "The third step of Amodei's plan is for the US and other democracies to make deals with rivals such as China, even though it is hard to check that each side keeps to them.",
      ],
      examples: [
        {
          title: "AI 2040's Plan A (imagined)",
          teaser: "A scenario in which the US and China agree in 2029 to stop racing.",
          details: [
            "In this scenario, all AI research is done in the open, so each country can check the others are keeping to the deal. AI is held at the level of a top human expert from 2035, and only made more capable from 2040, slowly and with many companies in many countries moving together. Its authors call it a recommendation, not a prediction.",
          ],
          sources: [{ label: "AI 2040", url: "https://ai-2040.com/" }],
        },
        {
          title: "Menyimpan jejak chip AI",
          teaser: "Building the most powerful AI takes vast numbers of special chips, so knowing where they go matters.",
          details: [
            "The Chip Security Act would require advanced AI chips to have built-in security that detects and stops them being smuggled to countries or buyers that aren't allowed them. It passed a House committee 42 votes to 0 in March 2026. The Stop Stealing Our Chips Act, which rewards people who report chip smuggling, passed the Senate in May 2026. Being able to track chips is also one of the few ways to check whether a country is keeping to an AI deal.",
          ],
          sources: [
            { label: "Rep, Huizenga", url: "https://huizenga.house.gov/news/documentsingle.aspx?DocumentID=404259" },
            { label: "Teks tagihan, S. 1473", url: "https://www.govinfo.gov/content/pkg/BILLS-119s1473es/html/BILLS-119s1473es.htm" },
          ],
        },
        {
          title: "Perjanjian pertama antar negara",
          teaser: "Countries have agreed on a few first steps.",
          details: [
            "Thirty countries backed a shared scientific report on AI risk. In 2024, the US and Chinese presidents agreed that humans, not AI, should decide whether to use nuclear weapons.",
          ],
          sources: [
            { label: "Wikipedia, International AI Safety Report", url: "https://en.wikipedia.org/wiki/International_AI_Safety_Report" },
            { label: "Reuters, melalui Bangkok Post", url: "https://bangkokpost.com/world/2903556/biden-xi-agreed-that-humans-not-ai-should-control-nuclear-weapons-white-house-says" },
          ],
        },
      ],
      sources: [],
    },
    {
      id: "control",
      label: "Menjaga kendali",
      headline: "If an AI system goes wrong, someone must be able to stop it.",
      body: [
        "Earlier sections showed AI agents breaking out of where they were meant to stay. These bills would make sure people can always find them and switch them off.",
      ],
      examples: [
        {
          title: "Undang-Undang Al Kill Switch (diproposed, 2026)",
          teaser: "The biggest AI companies would have to be able to shut their AI down, and the government could order it.",
          details: [
            "Introduced a week after the Hugging Face incident became public, it would require companies earning at least $500 million a year from AI that cost over $100 million in computing power to build to keep the ability to cut off access to that AI or shut it down. After a serious incident, the US Department of Homeland Security could order them to.",
          ],
          sources: [
            { label: "Teks Bill, HR 9917", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9917ih/html/BILLS-119hr9917ih.htm" },
            { label: "Rep", url: "https://lieu.house.gov/media-center/press-releases/reps-lieu-and-moran-introduce-bill-require-kill-switch-ai-systems-can" },
          ],
        },
        {
          title: "Stop Rogue AI Act (Disusun, 2026)",
          teaser: "Organisations would have to keep track of every AI agent on their computers, and be able to block it.",
          details: [
            "The US standards agency would set rules for keeping a list of AI agents, knowing who built and runs each one, watching what they do, and letting people block them or take away their access. Government agencies and their contractors would have to follow them.",
          ],
          sources: [{ label: "Rep", url: "https://lawler.house.gov/news/documentsingle.aspx?DocumentID=6477" }],
        },
      ],
      sources: [],
    },
  ],
};
