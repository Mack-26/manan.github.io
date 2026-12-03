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

const ROB599 = 'https://github.com/yayuanli-org/awesome-physical-ai/tree/main/courses/umich-26fall-rob599-physically-grounded-ai-agents';
const notes = (dir) => `${ROB599}/lectures/${dir}`;

export const reading = {
  course: 'ROB 599: Physically-Grounded AI Agents',
  term: 'University of Michigan, Fall 2026',
  instructors: 'Jason J. Corso and Yayuan Li',
  courseHref: ROB599,
  hubHref: 'https://yayuanli-org.github.io/awesome-physical-ai/',
  repoHref: 'https://github.com/yayuanli-org/awesome-physical-ai',
  intro:
    'This term I read my way through Awesome Physical AI, a shared database of papers on AI that sees and acts in the physical world, and debated it every week in ROB 599. Each session put two to four papers against each other on one question.',
  debates: [
    { topic: 'From virtual to physical AI', papers: ['ReAct'], href: notes('02-where-the-field-stands') },
    { topic: 'The human as the embodiment', papers: ['Ego-Exo4D', 'GuideMe'], href: notes('04-human-as-the-embodiment') },
    { topic: 'Representation: JEPA vs. diffusion', papers: ['I-JEPA', 'DDPM'], href: notes('05-representation') },
    { topic: 'Anticipating on a robot: JEPA vs. diffusion', papers: ['VLA-JEPA', 'Cosmos Policy'], href: notes('06-anticipate') },
    { topic: 'Deciding: pick a skill or write code', papers: ['SayCan', 'Code as Policies'], href: notes('07-decide') },
    { topic: 'Acting from human video: hands vs. latent actions', papers: ['EgoScale', 'LAPT-Scale'], href: notes('08-act-from-human-video') },
    { topic: 'Continual learning: training vs. architecture', papers: ['Self-Distillation', 'Nested Learning'], href: notes('09-continual-learning') },
    { topic: 'Memory: full detail vs. short lessons', papers: ['ACE', 'ReasoningBank'], href: notes('10-memory') },
    { topic: 'Multi-agent debate: argue or vote', papers: ['Multiagent Debate', 'Debate or Vote'], href: notes('11-multi-agent-debate') },
    { topic: 'Agent swarms: with or without a lead', papers: ['Kimi K2.5 Agent Swarm', 'Scaling Agent Systems'], href: notes('12-agent-swarms') },
    { topic: 'Mistake detection: what, when and where vs. why', papers: ['MATT', 'AHA'], href: notes('13-mistake-detection') },
    { topic: 'Where the field disagrees', papers: ['Five open questions, no papers'], href: notes('14-where-the-field-disagrees') },
  ],
};
