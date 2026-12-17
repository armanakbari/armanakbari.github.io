// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "* Equal Contribution, † Corresponding Author(s)",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-i-am-starting-my-phd-at-northeastern-university",
          title: 'I am starting my PhD at  Northeastern University.',
          description: "",
          section: "News",},{id: "news-our-paper-vote-vision-language-action-optimization-with-trajectory-ensemble-voting-was-accepted-at-icann-2026",
          title: 'Our paper VOTE: Vision-Language-Action Optimization with Trajectory Ensemble Voting was accepted at ICANN...',
          description: "",
          section: "News",},{id: "news-we-arxived-circuitsense-and-the-hierarchical-synthetic-generation-code",
          title: 'We arxived CircuitSense and the hierarchical synthetic generation code.',
          description: "",
          section: "News",},{id: "news-we-release-our-paper-beyond-overall-accuracy-pose-and-occlusion-driven-fairness-analysis-in-pedestrian-detection-for-autonomous-driving-on-arxiv",
          title: 'We release our paper Beyond Overall Accuracy: Pose- and Occlusion-driven Fairness Analysis in...',
          description: "",
          section: "News",},{id: "news-circuitsense-got-accepted-in-neurips-2025-math-ai-the-5th-workshop-on-mathematical-reasoning-and-ai-and-will-be-presented-in-san-diego-convention-center-on-december-6th",
          title: 'CircuitSense got accepted in NeurIPS 2025 MATH-AI, The 5th Workshop on Mathematical Reasoning...',
          description: "",
          section: "News",},{id: "news-circuitsense-full-version-got-accepted-in-iclr-2026",
          title: 'CircuitSense (full version) got accepted in  ICLR 2026!',
          description: "",
          section: "News",},{id: "news-two-papers-were-accepted-at-dac-2026",
          title: 'Two papers were accepted at DAC 2026!',
          description: "",
          section: "News",},{id: "news-i-received-my-m-s-in-computer-engineering-from-northeastern-university-with-a-concentration-in-computer-vision-machine-learning-and-algorithms-cvla-along-the-way-to-my-ph-d",
          title: 'I received my M.S. in Computer Engineering from Northeastern University, with a concentration...',
          description: "",
          section: "News",},{id: "news-our-paper-cross-platform-scaling-of-vision-language-action-models-from-edge-to-cloud-gpus-was-accepted-at-glsvlsi-2026",
          title: 'Our paper Cross-Platform Scaling of Vision-Language-Action Models from Edge to Cloud GPUs was...',
          description: "",
          section: "News",},{id: "news-joined-roboforce-as-an-ai-resident",
          title: 'Joined  RoboForce as an AI Resident.',
          description: "",
          section: "News",},{id: "news-actquant-and-palette-were-accepted-in-neurips-2026",
          title: 'ActQuant and Palette were accepted in  NeurIPS 2026!',
          description: "",
          section: "News",},{id: "news-roboforce-released-its-technical-blog-rf-0-5-geometry-and-touch-for-the-last-millimeter-introducing-a-robot-manipulation-model-for-precision-critical-contact-rich-industrial-tasks",
          title: 'RoboForce released its technical blog RF-0.5: Geometry and Touch for the Last Millimeter,...',
          description: "",
          section: "News",},{id: "news-flash-wam-and-phyground-were-accepted-in-iclr-2027-see-you-in-san-francisco",
          title: 'Flash-WAM and PhyGround were accepted in ICLR 2027! See you in San Francisco....',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
