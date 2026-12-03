// Research page content. Kept high level on purpose: what each project asks and what it
// achieved, not how. Numbers come from the résumé (Dec 2026); don't add ones that aren't there.

export const researchProjects = [
  {
    id: 'medical-video',
    title: 'Medical and surgical video understanding',
    where: 'Corso Lab, University of Michigan',
    when: '2026 – now',
    summary:
      'Surgical and clinical videos are long, specialised and full of fine detail, and general-purpose video models often miss what is actually happening in them. I work on helping a video language model get better at the medical videos it is given, at the time it is used, so it can be brought to a new clinical setting without starting over.',
    results: ['MedVidBench accuracy from 23% to 83%'],
    status: 'First-author paper in review at CVPR 2027',
  },
  {
    id: 'long-video',
    title: 'Long video understanding',
    where: 'Corso Lab, University of Michigan',
    when: '2026 – now',
    summary:
      'Video language models look at a handful of frames at a time and lose the thread over long videos: who did what, and in what order. I work on giving them a sense of what came before and after, so their answers draw on the whole video instead of one clip.',
    results: ['53% higher accuracy on LVBench'],
    status: 'Ongoing',
  },
  {
    id: 'visual-grounding',
    title: 'Is the model still looking? Visual grounding inside VLMs',
    where: 'Corso Lab, University of Michigan',
    when: '2026 – now',
    summary:
      'Vision-language models sometimes describe things the image does not show. I study how a model’s internal signals, its next-word scores and hidden states, change as it leans on the image or drifts away from it, and use what that reveals to catch and correct hallucinations while the model is still answering, without retraining it.',
    results: ['Fewer hallucinations mid-answer, no retraining'],
    status: 'Ongoing',
  },
  {
    id: 'training-speed',
    title: 'Making video model research fast enough to iterate on',
    where: 'Corso Lab, University of Michigan',
    when: '2026 – now',
    summary:
      'The projects above train and evaluate large video models on multi-GPU servers, where a slow step means a lost day. I profile and rebuild the parts of the training and evaluation stack that hold the work back, without changing what the model computes.',
    results: ['85× faster training step (105 s to 1.23 s)', 'Evaluation per step from 123 s to 32 s'],
    status: 'Ongoing',
  },
  {
    id: 'lilseeground',
    title: 'Small VLMs for 3D visual grounding',
    where: 'Independent project',
    when: '2026',
    summary:
      'Can a model small enough for a robot or headset find “the chair left of the desk” in a 3D scan as well as a 72-billion-parameter model? I built an evaluation pipeline to find out.',
    results: ['A 4B model beat the 72B baseline (+3.13 Acc@25)', 'A 2B model matched it in 4 GB of memory'],
    status: 'Write-up available',
    href: '/projects/lilseeground',
  },
  {
    id: '4d-robustness',
    title: 'How 4D reconstruction holds up in bad weather',
    where: 'ROB 535, Self-Driving Cars · team project',
    when: '2026',
    summary:
      'Models that rebuild a moving 3D scene from video are tested on clear-day footage. We built a benchmark that adds fog, snow, rain and camera faults to measure how much their depth and pose estimates degrade.',
    results: ['27 scenes, 729 clips, 6 sensor faults plus 3 weather types'],
    status: 'Course project',
  },
];

// Papers I've read. Each links to the paper itself. Group by `topic`; groups render in TOPICS order.
// Venue is the published venue when known, else 'arXiv'.
export const TOPICS = [
  'Representation and world models',
  'Learning from human video',
  'Robots that plan and act',
  'Spotting mistakes',
  'Agents that learn and remember',
  'Many agents',
];

export const reading = {
  intro:
    'Papers I’ve read closely, most of them argued over in ROB 599: Physically-Grounded AI Agents (University of Michigan, Fall 2026), where each week two papers went head to head on one question.',
  papers: [
    { topic: 'Representation and world models', title: 'Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture', short: 'I-JEPA', authors: 'Assran et al.', venue: 'ICCV 2023', href: 'https://arxiv.org/abs/2301.08243' },
    { topic: 'Representation and world models', title: 'Denoising Diffusion Probabilistic Models', short: 'DDPM', authors: 'Ho, Jain, Abbeel', venue: 'NeurIPS 2020', href: 'https://arxiv.org/abs/2006.11239' },
    { topic: 'Representation and world models', title: 'VLA-JEPA: Enhancing Vision-Language-Action Model with Latent World Model', authors: 'Sun et al.', venue: 'arXiv 2026', href: 'https://arxiv.org/abs/2602.10098' },
    { topic: 'Representation and world models', title: 'Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning', authors: 'Kim et al.', venue: 'arXiv 2026', href: 'https://arxiv.org/abs/2601.16163' },

    { topic: 'Learning from human video', title: 'Ego-Exo4D: Understanding Skilled Human Activity from First- and Third-Person Perspectives', authors: 'Grauman et al.', venue: 'CVPR 2024', href: 'https://arxiv.org/abs/2311.18259' },
    { topic: 'Learning from human video', title: 'GuideMe: Multi-Domain Task Guidance and Intervention in Streaming Video', authors: 'Liu et al.', venue: 'ECCV 2026', href: 'https://arxiv.org/abs/2607.02991' },
    { topic: 'Learning from human video', title: 'EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data', authors: 'Zheng et al.', venue: 'arXiv 2026', href: 'https://arxiv.org/abs/2602.16710' },
    { topic: 'Learning from human video', title: 'LAPT-Scale: Scaling Embodied Policies with Latent Action Pre-Training on Human Videos', authors: 'Xiang et al.', venue: 'CoRL 2026', href: 'https://arxiv.org/abs/2610.13732' },

    { topic: 'Robots that plan and act', title: 'ReAct: Synergizing Reasoning and Acting in Language Models', authors: 'Yao et al.', venue: 'ICLR 2023', href: 'https://arxiv.org/abs/2210.03629' },
    { topic: 'Robots that plan and act', title: 'Do As I Can, Not As I Say: Grounding Language in Robotic Affordances', short: 'SayCan', authors: 'Ahn et al.', venue: 'CoRL 2022', href: 'https://arxiv.org/abs/2204.01691' },
    { topic: 'Robots that plan and act', title: 'Code as Policies: Language Model Programs for Embodied Control', authors: 'Liang et al.', venue: 'ICRA 2023', href: 'https://arxiv.org/abs/2209.07753' },

    { topic: 'Spotting mistakes', title: 'Mistake Attribution: Fine-Grained Mistake Understanding in Egocentric Videos', short: 'MATT', authors: 'Li et al.', venue: 'CVPR 2026', href: 'https://arxiv.org/abs/2511.20525' },
    { topic: 'Spotting mistakes', title: 'AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in Robotic Manipulation', authors: 'Duan et al.', venue: 'ICLR 2025', href: 'https://arxiv.org/abs/2410.00371' },

    { topic: 'Agents that learn and remember', title: 'Self-Distillation Enables Continual Learning', authors: 'Shenfeld et al.', venue: 'arXiv 2026', href: 'https://arxiv.org/abs/2601.19897' },
    { topic: 'Agents that learn and remember', title: 'Nested Learning: The Illusion of Deep Learning Architectures', authors: 'Behrouz et al.', venue: 'NeurIPS 2025', href: 'https://arxiv.org/abs/2512.24695' },
    { topic: 'Agents that learn and remember', title: 'Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models', short: 'ACE', authors: 'Zhang et al.', venue: 'ICLR 2026', href: 'https://arxiv.org/abs/2510.04618' },
    { topic: 'Agents that learn and remember', title: 'ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory', authors: 'Ouyang et al.', venue: 'ICLR 2026', href: 'https://arxiv.org/abs/2509.25140' },

    { topic: 'Many agents', title: 'Improving Factuality and Reasoning in Language Models through Multiagent Debate', authors: 'Du et al.', venue: 'ICML 2024', href: 'https://arxiv.org/abs/2305.14325' },
    { topic: 'Many agents', title: 'Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?', authors: 'Choi et al.', venue: 'NeurIPS 2025', href: 'https://arxiv.org/abs/2508.17536' },
    { topic: 'Many agents', title: 'Kimi K2.5: Visual Agentic Intelligence', authors: 'Kimi Team', venue: 'arXiv 2026', href: 'https://arxiv.org/abs/2602.02276' },
    { topic: 'Many agents', title: 'Towards a Science of Scaling Agent Systems', authors: 'Kim et al.', venue: 'arXiv 2025', href: 'https://arxiv.org/abs/2512.08296' },
  ],
};
