# Uday Singh · C++ systems and graphics

A portfolio built with React, TypeScript, Vite and Tailwind CSS. The project gallery opens with Pixel, Volt and QuartzDB. Use the filters or **View all 7 projects** to see the rest.

![Desktop layout with a pixel-art profile and three featured projects](docs/desktop.png)

[Mobile layout](docs/mobile.png) · [Project descriptions and links](src/data/portfolioData.ts) · [Browser simulations](src/components/demos)

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and compile the site into `dist/`. Run `npm run preview` to serve that build.

- **Explore** opens a browser simulation. Each **Source** link leads to the corresponding C++ repository. The simulations illustrate individual concepts and produce no native benchmark measurements.
- **Resume** downloads the [systems and graphics résumé](public/RESUME_Q-1.pdf). The contact section also links to the [game development](public/UdaySingh_ResumeGameDev.pdf) and [Linux and systems](public/RESUME_cont.pdf) versions. The production build serves the copies in `public/`.
- **Contact** provides an email link and a copy button. The visitor's email app handles sending.
- Sound starts muted. The project dialogs support Escape and restore keyboard focus on close.

## Project evidence · 12 December 2026

The checks below distinguish locally run C++ tests from implementation details established by reading source. Each repository can change after the review.

| Project and evidence | What the evidence supports |
| --- | --- |
| [Pixel benchmark](https://github.com/KAAZamapiloT/pixel#renderer-benchmark) · `f8dd866` | The CPU renderer uses perspective projection, barycentric triangle filling, depth testing and mesh culling. The published timings cover the aggregate per-frame `RenderMesh()` loop. See the scope below. |
| [Volt slot-map tests](https://github.com/KAAZamapiloT/Volt/blob/main/tests/slotmap_gtest.hpp) · `2b0ce0f` | All 14 slot-map tests passed in Release. The checked lookup `try_get` validates occupancy and generation. The linear allocator, pool allocator and single-producer/single-consumer queue test programs also passed. The thread pool uses a mutex and condition variables. |
| [QuartzDB scale test](https://github.com/KAAZamapiloT/QUARTZ_DB/blob/main/tests/sql_scale_tests.cpp) · `ebaa3c8` | The pager uses 4 KiB slotted pages. A disk-backed B+ tree indexes integer primary keys. All three B+ tree tests passed, including split and reopen coverage. The 120,000-row SQL test passed three times. |
| [KnightEngine application loop](https://github.com/KAAZamapiloT/Knight/blob/main/src/Core/Application.cpp) | The engine passes elapsed frame time to its layers. The loop gives no fixed 60 FPS guarantee. |
| [MNU-OS cgroup manager](https://github.com/KAAZamapiloT/Project-MNU-OS/blob/main/src/CgroupManager.cpp) · `e78f33f` | The runtime writes `memory.max` and `pids.max` to limit memory and process count. The reviewed code sets no CPU quota. |
| [Polar Bear chase task](https://github.com/KAAZamapiloT/POLAR_BEAR/blob/main/Source/POLAR_BEAR/EvilWomen_TaskChasePlayer.cpp) | A Behavior Tree task reads the target position from a blackboard and directs the AI controller toward it. |
| [Project Canvas scene builder](https://github.com/KAAZamapiloT/Project-CANVAS/blob/master/Source/Project_CANVAS/SceneBuilder.cpp) | The builder applies a JSON plan to lighting, fog and actors. The source establishes the data flow. No end-to-end inference latency was measured. |

### Pixel timing scope

The published 216-object scene used a 512 × 512 buffer. The baseline already culled triangles. Its render loop averaged **73.415 ms** over 779 frames. With mesh culling enabled, it averaged **32.611 ms** over 1,885 frames. These are historical results from one run per configuration. They exclude SDL texture upload and presentation. The review checked the timing boundaries in the source without rerunning the benchmark.

### QuartzDB test conditions

Windows x64, Intel Core i7-13700HX, MSVC 19.51.36263, CMake and Ninja, Release build. Each run created a fresh database, inserted 120,000 rows with sequential integer keys and performed 120,000 point reads. The generator used seed 1337 and sampled with replacement. The test checked the tag and score for each result.

| Run | Inserts per second | Primary-key reads per second |
| --- | ---: | ---: |
| 1 | 30,502 | 48,120 |
| 2 | 30,429 | 49,860 |
| 3 | 30,923 | 50,009 |

The test times entire loops, including SQL string construction and result checks. These rates depend on the machine and workload. They do not establish tail latency, crash recovery or performance for other queries.

To repeat the checks from the QuartzDB test build directory, run the following in PowerShell.

```powershell
.\quartz_tests.exe --gtest_filter=BPlusTreeTest.*
.\quartz_tests.exe --gtest_filter=SQLScaleTest.Scale_120000 --gtest_repeat=3
```

### Experience and awards

The [HackIIITV 2024 results](https://hackiiitv-2024.devpost.com/updates/30086-and-the-winners-are) list Uday's team as one of two first runners-up in the Open Innovation track. The [AgentOS repository](https://github.com/KAAZamapiloT/agent-os) documents the research topic. Academic details, internship dates, club responsibilities and participation counts come from the author's records.

## Website checks

The production build passed browser checks at 1366 × 768 and 375 × 812. These covered navigation, mobile menu behavior, gallery filtering, the seven previews, keyboard focus, sound controls, email copying, PDF routes and the primary résumé download. The desktop and mobile screenshots above show the opening section at 1440 × 1140 and 390 × 932.
