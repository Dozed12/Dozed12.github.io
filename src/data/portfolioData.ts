export type RoleTrackId = 'software' | 'unity';

export interface CVDocument {
  id: RoleTrackId;
  label: string;
  shortLabel: string;
  filename: string;
}

export interface SkillRow {
  label: string;
  value: string;
}

export interface MediaItem {
  type: 'image' | 'video' | 'youtube';
  src: string;
  poster?: string;
  caption?: string;
  aspect?: 'video' | 'square' | 'phone';
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  project?: {
    name: string;
    url: string;
    demoUrl?: string;
  };
  bullets: string[];
  technologies?: string;
  media?: MediaItem[];
}

export interface ProjectEntry {
  title: string;
  subtitle: string;
  period?: string;
  url: string;
  bullets?: string[];
  description?: string;
  featured?: boolean;
  media?: MediaItem[];
}

export interface TrackData {
  id: RoleTrackId;
  tabLabel: string;
  title: string;
  location: string;
  profile: string;
  cv: CVDocument;
  skills: SkillRow[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  thesis?: string;
}

export const CV_DOCUMENTS: Record<RoleTrackId, CVDocument> = {
  software: {
    id: 'software',
    label: 'Software Engineer CV (PDF)',
    shortLabel: 'Software Engineer CV',
    filename: 'cvs/CV-FranciscoMoreira-November2026.pdf',
  },
  unity: {
    id: 'unity',
    label: 'Unity Developer CV (PDF)',
    shortLabel: 'Unity Developer CV',
    filename: 'cvs/CV-Francisco-Moreira-Unity-Developer.pdf',
  },
};

const DAWN_APART_MEDIA: MediaItem[] = [
  {
    type: 'image',
    src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1866300/ss_2637a5f76b742a6818719a3911083600b2490014.1920x1080.jpg',
    caption: 'Dawn Apart — Factory & colony simulation (Steam)',
  },
  {
    type: 'image',
    src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1866300/ss_53fe634fb759a470f8060302d9a28237b0c40ffd.1920x1080.jpg',
    caption: 'Dawn Apart — Real-time voxel destruction & automation',
  },
  {
    type: 'youtube',
    src: 'https://www.youtube.com/embed/nhC4ybcixww',
    poster:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1866300/9569bf5c864c4cefe1ab4461eff461b89d042a30/header.jpg',
    caption: 'Dawn Apart — Gameplay Video',
  },
];

const ECO_MEDIA: MediaItem[] = [
  {
    type: 'image',
    src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/382310/ss_1274926dada7ac4f001d973fa7db6028c06c6b70.1920x1080.jpg',
    caption: 'Eco — Multiplayer ecosystem simulation (Steam)',
  },
  {
    type: 'image',
    src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/382310/ss_51131190262e47a1ad9160a3a727bc0957984875.1920x1080.jpg',
    caption: 'Eco — World & player-built infrastructure',
  },
  {
    type: 'youtube',
    src: 'https://www.youtube.com/embed/ud_refZuQoA',
    poster:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/382310/669bd5d9c8d2469a776d81011670f2889fac86b0/header.jpg',
    caption: 'Eco — Gameplay Video',
  },
];

export const TRACKS: Record<RoleTrackId, TrackData> = {
  software: {
    id: 'software',
    tabLabel: 'Software Engineer',
    title: 'Software Engineer · C#/.NET · Backend · Full-Stack · Real-Time Systems',
    location: 'Lisbon, Portugal · Remote',
    profile:
      'Software engineer with five years of professional C#/.NET experience on Dawn Apart and Eco. Built HomiDrive, a cross-platform file-transfer application spanning desktop, mobile, backend services and remote networking. Experienced with complex codebases, API integrations, performance-sensitive systems and distributed teams.',
    cv: CV_DOCUMENTS.software,
    skills: [
      {
        label: 'Languages',
        value: 'C#, TypeScript, Rust, Go, SQL, Kotlin',
      },
      {
        label: 'Frameworks & platforms',
        value: '.NET, Unity, React, React Native, Node.js, Tauri, Axum',
      },
      {
        label: 'Systems & tools',
        value: 'REST APIs, SQLite, HTTPS/TLS, WireGuard, GCP, Git, GitHub Actions (CI/CD)',
      },
    ],
    experience: [
      {
        company: 'Industrial Technology and Witchcraft',
        role: 'Software Engineer',
        period: 'May 2023 – Present',
        location: 'Remote',
        project: {
          name: 'Dawn Apart',
          url: 'https://store.steampowered.com/app/1866300/Dawn_Apart/',
          demoUrl: 'https://www.youtube.com/watch?v=nhC4ybcixww',
        },
        bullets: [
          'Develop and maintain Unity/C# functionality for a commercial real-time game, working with .NET, LINQ and performance-sensitive systems.',
          'Use DOTS/ECS for data-oriented development and HLSL/Shader Graph for graphics features; collaborate through distributed Git-based workflows.',
        ],
        media: DAWN_APART_MEDIA,
      },
      {
        company: 'Strange Loop Games',
        role: 'Software Engineer',
        period: 'Nov 2021 – Mar 2023',
        location: 'Remote',
        project: {
          name: 'Eco',
          url: 'https://store.steampowered.com/app/382310/Eco/',
          demoUrl: 'https://www.youtube.com/watch?v=ud_refZuQoA',
        },
        bullets: [
          'Developed C#/.NET features for an established multiplayer game and contributed to graphics and desktop tooling using HLSL and WinForms.',
          'Integrated REST APIs and worked with Git and CI/CD in a fully remote production environment.',
        ],
        media: ECO_MEDIA,
      },
    ],
    projects: [
      {
        title: 'Within',
        subtitle: 'Web GIS and travel-time analysis',
        period: 'Aug 2026',
        url: 'https://within-one.vercel.app/',
        description:
          'Built a Next.js and TypeScript app that finds places to visit within a time budget, allowing for the trip there, the visit, and the trip back.',
        bullets: [
          'Integrated the Google Maps Isochrones API to retrieve GeoJSON boundaries for areas reachable on foot, by bike, or by car.',
          'Built a grid search that approximates the largest circle that fits inside the isochrone and uses it as the initial Google Places search area.',
          'Implemented point-in-polygon filtering for Google Places results and displayed the reachable area and matching places on an interactive map.',
        ],
        media: [
          {
            type: 'image',
            src: `${import.meta.env.BASE_URL}projects/within-reachability.webp`,
            caption: 'Within showing a travel-time boundary and 20 dessert spots for a 60-minute plan from Saldanha, Lisbon',
          },
        ],
      },
      {
        title: 'HomiDrive',
        subtitle: 'Cross-platform private cloud & file transfer',
        period: 'Feb 2026 – Aug 2026',
        url: 'https://homidrive.app/',
        featured: true,
        bullets: [
          'Built Windows desktop and Android clients with React, TypeScript, Rust/Tauri, React Native and native Kotlin integrations.',
          'Developed secure local file transfers, device discovery and remote access using Rust/Axum, HTTPS, mDNS, WireGuard and a Go relay service.',
          'Built a Node.js/SQLite account service with Stripe and Play Billing integrations; deployed services to GCP and automated builds with GitHub Actions.',
        ],
        media: [
          {
            type: 'video',
            src: 'https://homidrive.app/media/desktop-quick-transfer.mp4',
            poster: 'https://homidrive.app/media/desktop-02-drive-dark.webp',
            caption: 'HomiDrive Windows Desktop — Quick Transfer (Rust/Tauri + React)',
          },
          {
            type: 'image',
            src: 'https://homidrive.app/media/desktop-02-drive-dark.webp',
            caption: 'HomiDrive Windows Desktop Client — Private Drive UI',
          },
          {
            type: 'video',
            src: 'https://homidrive.app/media/phone-drive.mp4',
            poster: 'https://homidrive.app/media/phone-02-drive-dark.webp',
            caption: 'HomiDrive Android Client — Remote Private Drive (React Native + Kotlin)',
          },
        ],
      },
      {
        title: 'True Object Visibility',
        subtitle: 'Unity Asset Store / Itch.io',
        url: 'https://francm.itch.io/true-object-visibility-unity',
        description:
          'Pixel-perfect object visibility detection using Unity camera rendering.',
        media: [
          {
            type: 'image',
            src: 'https://img.itch.zone/aW1hZ2UvMTA2Mzk0MS82MDkwNjQzLnBuZw==/original/nZKJ5m.png',
            caption: 'True Object Visibility — Camera-based occlusion detection in Unity',
          },
          {
            type: 'image',
            src: 'https://img.itch.zone/aW1hZ2UvMTA2Mzk0MS82MDkwNjQ1LnBuZw==/original/P9CZ4H.png',
            caption: 'True Object Visibility — Inspector & debug visualization',
          },
        ],
      },
      {
        title: 'NURBS Surface',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/tools/modeling/nurbs-surface-206219',
        description:
          'Unity modeling tool for procedural generation, evaluation, and manipulation of Non-Uniform Rational B-Splines (NURBS) surfaces directly inside Unity.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/5db50590-0400-4a46-ad10-8003591b02d1.jpg?v=1',
            caption: 'NURBS Surface — Parametric surface modeling and evaluation tool for Unity',
          },
        ],
      },
      {
        title: 'Voronoi Image Generator',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/vfx/shaders/voronoi-image-generator-201019',
        description:
          'Runtime Voronoi image and texture generator using GPU shaders with customizable Minkowski metric generalization.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/4b1071b5-2de9-4165-930a-19a2d1550252.jpg?v=1',
            caption: 'Voronoi Image Generator — Runtime GPU shader with Minkowski metrics',
          },
        ],
      },
      {
        title: 'Sprite Variant Generator',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/tools/painting/sprite-variant-generator-202341',
        description:
          'Unity tool for procedural sprite palette swapping, color variation generation, and texture variant baking both in-editor and at runtime.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/716cf47f-2026-41a3-9e37-844a262a0147.jpg?v=1',
            caption: 'Sprite Variant Generator — Dynamic sprite color variations and palette generation',
          },
        ],
      },
      {
        title: 'p5.voronoi',
        subtitle: 'Open Source (JavaScript)',
        url: 'https://github.com/Dozed12/p5.voronoi',
        description: 'JavaScript Voronoi diagram library for p5.js.',
        media: [
          {
            type: 'image',
            src: 'https://raw.githubusercontent.com/Dozed12/p5.voronoi/master/screenshot.png',
            caption: 'p5.voronoi — Voronoi diagram rendering in p5.js',
          },
        ],
      },
      {
        title: 'Fantasy World Map Generator',
        subtitle: 'Open Source (Python)',
        url: 'https://github.com/Dozed12/df-style-worldgen',
        description:
          'Python procedural world generation and civilization simulation inspired by Dwarf Fortress.',
        media: [
          {
            type: 'image',
            src: 'https://raw.githubusercontent.com/Dozed12/df-style-worldgen/master/Screenshots/1.png',
            caption: 'Fantasy World Map Generator — Procedural biomes & civilization history',
          },
        ],
      },
    ],
  },

  unity: {
    id: 'unity',
    tabLabel: 'Unity Developer',
    title: 'Unity / C# Software Engineer',
    location: 'Porto, Portugal · Remote',
    profile:
      'Unity / C# software engineer with 5 years of professional game-development experience, including work on Dawn Apart and Eco. Technical background spans Unity, .NET, DOTS/ECS, HLSL, Shader Graph, computer graphics, procedural generation, game systems, AI, and UI. Published multiple Unity Asset Store tools and maintains open-source and personal graphics-focused projects.',
    cv: CV_DOCUMENTS.unity,
    skills: [
      {
        label: 'Core',
        value: 'C#, Unity, .NET, LINQ, SQL',
      },
      {
        label: 'Graphics & performance',
        value: 'HLSL, Compute Shaders, DOTS/ECS',
      },
      {
        label: 'Tools & frameworks',
        value: 'Git, CI/CD',
      },
      {
        label: 'Areas',
        value: 'Graphics/Shaders, Procedural Generation, Game Systems, AI, UI',
      },
    ],
    experience: [
      {
        company: 'Industrial Technology and Witchcraft',
        role: 'Unity Software Engineer',
        period: 'May 2023 – Present',
        location: 'Remote | Porto, Portugal',
        project: {
          name: 'Dawn Apart',
          url: 'https://store.steampowered.com/app/1866300/Dawn_Apart/',
          demoUrl: 'https://www.youtube.com/watch?v=nhC4ybcixww',
        },
        bullets: [
          'Unity / C# development on Dawn Apart in a remote production environment.',
          'Professional stack includes data-oriented Unity development and real-time graphics technologies.',
        ],
        technologies: 'Unity, C#, LINQ, .NET, DOTS/ECS, HLSL, Shader Graph, Git',
        media: DAWN_APART_MEDIA,
      },
      {
        company: 'Strange Loop Games',
        role: 'Unity Software Engineer',
        period: 'Nov 2021 – Mar 2023',
        location: 'Remote | Porto, Portugal',
        project: {
          name: 'Eco',
          url: 'https://store.steampowered.com/app/382310/Eco/',
          demoUrl: 'https://www.youtube.com/watch?v=ud_refZuQoA',
        },
        bullets: [
          'Unity / C# development on Eco in a remote game-development team.',
          'Worked with graphics, desktop tooling, and continuous integration technologies as part of the project stack.',
        ],
        technologies: 'Unity, C#, LINQ, .NET, HLSL, WinForms, CI/CD, Git',
        media: ECO_MEDIA,
      },
      {
        company: 'Faculty of Engineering, University of Porto (FEUP)',
        role: 'Teaching Assistant - Computer Graphics',
        period: 'Sep 2019 – Dec 2019',
        location: 'Porto, Portugal',
        bullets: ['Teaching assistant for the Computer Graphics course.'],
      },
    ],
    projects: [
      {
        title: 'True Object Visibility',
        subtitle: 'Unity Asset',
        url: 'https://francm.itch.io/true-object-visibility-unity',
        description:
          'Unity asset for pixel-perfect object detection using Unity camera rendering.',
        media: [
          {
            type: 'image',
            src: 'https://img.itch.zone/aW1hZ2UvMTA2Mzk0MS82MDkwNjQzLnBuZw==/original/nZKJ5m.png',
            caption: 'True Object Visibility — Camera rendering detection',
          },
          {
            type: 'image',
            src: 'https://img.itch.zone/aW1hZ2UvMTA2Mzk0MS82MDkwNjQ1LnBuZw==/original/P9CZ4H.png',
            caption: 'True Object Visibility — Occlusion testing',
          },
          {
            type: 'image',
            src: 'https://img.itch.zone/aW1hZ2UvMTA2Mzk0MS82MDkwNjQyLnBuZw==/original/SD3Tpt.png',
            caption: 'True Object Visibility — Editor configuration',
          },
        ],
      },
      {
        title: 'NURBS Surface',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/tools/modeling/nurbs-surface-206219',
        description:
          'Unity modeling tool for procedural generation, evaluation, and manipulation of Non-Uniform Rational B-Splines (NURBS) surfaces directly inside Unity.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/5db50590-0400-4a46-ad10-8003591b02d1.jpg?v=1',
            caption: 'NURBS Surface — Parametric surface modeling and evaluation tool for Unity',
          },
        ],
      },
      {
        title: 'Voronoi Image Generator',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/vfx/shaders/voronoi-image-generator-201019',
        description:
          'Unity asset that generates Voronoi images at runtime using shaders, with Minkowski generalization.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/4b1071b5-2de9-4165-930a-19a2d1550252.jpg?v=1',
            caption: 'Voronoi Image Generator — Runtime GPU shader with Minkowski metrics',
          },
        ],
      },
      {
        title: 'Sprite Variant Generator',
        subtitle: 'Unity Asset Store',
        url: 'https://assetstore.unity.com/packages/tools/painting/sprite-variant-generator-202341',
        description:
          'Unity tool for procedural sprite palette swapping, color variation generation, and texture variant baking both in-editor and at runtime.',
        media: [
          {
            type: 'image',
            src: 'https://assetstorev1-prd-cdn.unity3d.com/key-image/716cf47f-2026-41a3-9e37-844a262a0147.jpg?v=1',
            caption: 'Sprite Variant Generator — Dynamic sprite color variations and palette generation',
          },
        ],
      },
      {
        title: 'p5.voronoi',
        subtitle: 'JavaScript Library',
        url: 'https://github.com/Dozed12/p5.voronoi',
        description:
          'Voronoi diagram library for the p5 JavaScript graphics library.',
        media: [
          {
            type: 'image',
            src: 'https://raw.githubusercontent.com/Dozed12/p5.voronoi/master/screenshot.png',
            caption: 'p5.voronoi — Interactive Voronoi cells in p5.js',
          },
        ],
      },
      {
        title: 'Fantasy World Map Generator',
        subtitle: 'Procedural Generation',
        url: 'https://github.com/Dozed12/df-style-worldgen',
        description:
          'Fantasy world-map generator inspired by Dwarf Fortress.',
        media: [
          {
            type: 'image',
            src: 'https://raw.githubusercontent.com/Dozed12/df-style-worldgen/master/Screenshots/1.png',
            caption: 'Fantasy World Map Generator — Procedural world & biome map',
          },
        ],
      },
    ],
    thesis:
      'Computer Vision System for Alphanumeric Code and Symbol Recognition in Welding Blueprints (2021)',
  },
};

export const EDUCATION = {
  degree: 'MSc in Informatics and Computing Engineering',
  institution: 'University of Porto (FEUP)',
  period: '2016 – 2021',
  taNote: 'Computer Graphics Teaching Assistant (FEUP, 2019)',
  languages: 'Portuguese (native), English (professional)',
};

export const SOCIAL_LINKS = {
  email: 'frantommor@gmail.com',
  github: 'https://github.com/Dozed12',
  linkedin: 'https://pt.linkedin.com/in/francisco-moreira-699492133',
  unityAssetStore: 'https://assetstore.unity.com/publishers/28998',
  homidrive: 'https://homidrive.app/',
};
