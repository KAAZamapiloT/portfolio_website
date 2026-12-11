import type { Project } from '../types';

export const PROFILE = {
  name: 'Uday Singh',
  email: 'dev352418@gmail.com',
  github: 'https://github.com/KAAZamapiloT',
  linkedin: 'https://www.linkedin.com/in/uday-singh-5b5a3828b/',
};

export const RESUMES = [
  { name: 'Systems & graphics', file: '/RESUME_Q-1.pdf' },
  { name: 'Game development', file: '/UdaySingh_ResumeGameDev.pdf' },
  { name: 'Linux & systems', file: '/RESUME_cont.pdf' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Pixel',
    categories: ['Graphics'],
    cover: 0,
    description: 'A 3D software renderer that projects triangles and tests depth on the CPU.',
    stack: ['C++23', 'SDL3', 'Tracy'],
    repo: 'pixel',
    demo: 'rasterizer',
    detail: 'I wrote the camera and projection math, then used barycentric coordinates to fill triangles. A depth buffer resolves overlaps. The renderer skips meshes outside the camera’s view before processing their triangles.',
    evidence: {
      text: 'With 216 objects at 512 × 512, the RenderMesh() loop averaged 73.4 ms in the baseline run and 32.6 ms in the run with mesh culling. Both exclude SDL upload and presentation.',
      link: '#renderer-benchmark',
      label: 'See both runs',
    },
  },
  {
    title: 'Volt',
    categories: ['Systems'],
    cover: 1,
    description: 'A C++ library for memory allocation, object storage, and inter-thread queues.',
    stack: ['C++23', 'Allocators', 'Concurrency'],
    repo: 'Volt',
    demo: 'allocator',
    detail: 'The linear allocator advances through a supplied buffer. The pool allocator reuses fixed-size slots. Volt also includes a single-producer, single-consumer queue and a thread pool that uses a mutex and condition variables.',
    evidence: {
      text: 'The slot map pairs each index with a generation counter. A checked lookup rejects an old handle after its slot has been reused.',
      link: '/blob/main/tests/slotmap_gtest.hpp',
      label: 'View slot-map tests',
    },
  },
  {
    title: 'QuartzDB',
    categories: ['Systems'],
    cover: 2,
    description: 'An embedded SQL database with 4 KiB slotted pages and an on-disk B+ tree index.',
    stack: ['C++23', 'SQL', 'B+ tree'],
    repo: 'QUARTZ_DB',
    demo: 'sql',
    detail: 'A SQL statement passes through a lexer, parser, and executor. For an integer primary key, the index maps the key to a record’s page and slot. A pager reads and writes the underlying file.',
    evidence: {
      text: 'The scale test inserted 120,000 rows, then checked 120,000 randomly selected primary keys against the expected data. It passed in three local Release runs.',
      link: '/blob/main/tests/sql_scale_tests.cpp',
      label: 'View scale test',
    },
  },
  {
    title: 'KnightEngine',
    categories: ['Game Dev', 'Graphics'],
    cover: 3,
    description: 'A game engine project that connects SDL3 window events to an OpenGL renderer.',
    stack: ['C++', 'SDL3', 'OpenGL'],
    repo: 'Knight',
    demo: 'engine',
    detail: 'The application loop measures the time since the previous frame and passes it to each active layer. SDL3 handles input and window events, and the graphics layer submits draw calls through OpenGL.',
  },
  {
    title: 'MNU-OS',
    categories: ['Systems'],
    cover: 4,
    description: 'A Linux container runtime that uses namespaces and cgroups v2 to isolate processes and set limits.',
    stack: ['C++17', 'Linux', 'cgroups v2'],
    repo: 'Project-MNU-OS',
    demo: 'container',
    detail: 'The CLI reads a JSON configuration. The runtime creates a child process in new Linux namespaces and writes memory and process limits to memory.max and pids.max. It then adds the child to the cgroup.',
  },
  {
    title: 'Polar Bear',
    categories: ['Game Dev'],
    cover: 5,
    description: 'A first-person horror game where you collect keys, solve puzzles, and hide from a pursuer.',
    stack: ['C++', 'Unreal Engine 5', 'Behavior Trees'],
    repo: 'POLAR_BEAR',
    demo: 'polarbear',
    detail: 'Gameplay components handle inventory, damage, and hiding places. Enemy behavior tree tasks select patrol points and read the player’s last known position from a blackboard to start a chase.',
  },
  {
    title: 'Project Canvas',
    categories: ['Game Dev', 'Graphics'],
    cover: 6,
    description: 'An Unreal Engine experiment that turns written scene descriptions into changes to a 3D world.',
    stack: ['C++', 'Unreal Engine 5', 'JSON'],
    repo: 'Project-CANVAS',
    demo: 'canvas',
    detail: 'A language model turns a prompt into a JSON scene plan. The project matches descriptions with available assets and resolves positions. The scene builder changes lighting and fog, updates props, and spawns actors.',
  },
];

export const SKILLS = [
  {
    name: 'Systems',
    tools: ['C++', 'Linux', 'CMake', 'Git'],
    text: 'Memory allocation, generational handles, inter-thread queues, and process isolation.',
    projects: ['Volt', 'MNU-OS'],
  },
  {
    name: 'Graphics',
    tools: ['C++', 'SDL3', 'OpenGL', 'Tracy'],
    text: 'Camera transforms, triangle rasterization, depth testing, and frustum culling.',
    projects: ['Pixel', 'KnightEngine'],
  },
  {
    name: 'Storage',
    tools: ['C++23', 'SQL', 'GoogleTest'],
    text: 'Page layouts, B+ tree indexing, query execution, and database scale tests.',
    projects: ['QuartzDB'],
  },
  {
    name: 'Games',
    tools: ['Unreal Engine 5', 'C++', 'JSON'],
    text: 'Behavior trees, gameplay components, inventory systems, and scene generation.',
    projects: ['Polar Bear', 'Project Canvas'],
  },
];

export const TIMELINE = [
  {
    title: 'Research intern',
    organization: 'IIIT Vadodara',
    time: 'May – Aug 2026',
    text: 'Studied how AI agents combine reusable skills. Designed a way to separate planning, execution, and recovery using a graph of tasks.',
    link: { label: 'AgentOS project', url: PROFILE.github + '/agent-os' },
  },
  {
    title: 'Secretary',
    organization: '9-Bit Robotics Club',
    time: 'Aug 2025 – May 2026',
    text: 'Organized Robo Soccer at Cerebro for 10 teams and 40 participants. Coordinated faculty approvals and component purchases.',
  },
  {
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'IIIT Vadodara',
    time: '2023 – 2027 (expected)',
    text: 'CPI 7.56. My coursework includes operating systems, databases, linear algebra, and computer graphics.',
  },
  {
    title: 'First runner-up, Open Innovation',
    organization: 'HackIIITV',
    time: '2024',
    text: 'My team built a 3D platformer for the campus hackathon.',
    link: { label: 'Official results', url: 'https://hackiiitv-2024.devpost.com/updates/30086-and-the-winners-are' },
  },
];
