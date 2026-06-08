/** Hard-coded home-page developer testimonials (source: Sanity CMS production). */
export type DeveloperTestimonial = {
  author: { name: string; handle: string; avatar: string };
  text: string;
  href?: string;
};

export const HOME_DEVELOPER_TESTIMONIALS: DeveloperTestimonial[] = [
  {
    author: {
      name: 'Dhaval Sharma',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/838a01406b8dc1c6470f5a4c137f1064d62733f1-152x192.jpg?rect=2,0,148,148&w=150&h=150',
    },
    text: 'Nitrostack distills complex AI infrastructure into intuitive, programmable artifacts. It has allowed our team, even those with minimal ML backgrounds, to move from concept to deployment in record time by leveraging straightforward building blocks like tools, skills, and resources.',
  },
  {
    author: {
      name: 'Luis Felipe H Mora',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/ba166a5252cf0477b594e3deb8d1730c953e198e-3000x4000.jpg?rect=0,401,3000,3000&w=150&h=150',
    },
    text: 'Just wrapped up a hackathon using the Nitrostack SDK and I’m blown away. I built a CRM-integrated CLI that handles LLM actions and campaign analytics under 2 days. The decorator-based architecture is really straightforward, and the synergy between NitroStudio and Nitrocloud is top-tier. It’s rare to find a suite this complete.',
  },
  {
    author: {
      name: 'Shivathanu',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/f2bd1f294111b8f0cbd893cecd714f99a93ff585-254x253.png?rect=1,0,253,253&w=150&h=150',
    },
    text: 'For a project that would otherwise require orchestrating several build tools, configs, & MCP server boilerplate by hand, NitroStack CLI reduced the setup time for a production-grade MCP app. It let me focus on security logic instead of infrastructure, making it a strong foundation for shipping MCP-native tools quickly with TypeScript.',
  },
  {
    author: {
      name: 'Pallav Tripathi',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/abadea04bb23811c7a78c3fca98ccd824784ec0e-390x404.png?rect=0,7,390,390&w=150&h=150',
    },
    text: 'I started using nitrostack for exploring and running defferent mcp servers and amazed by its easy to use features and compatibility with nestjs and nextjs javascript frameworks which is my default language of choice for development, ai chat is easy to integrate with my map server which is the most useful feature for me.',
  },
  {
    author: {
      name: 'Satnam Singh',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/3d97521ade086af47d5071a28635428f7f3cdd26-1792x2390.png?rect=0,48,1792,1792&w=150&h=150',
    },
    text: 'While experimenting with NitroStack for MCP-based tooling, what stood out to me was how much accidental complexity it removes from the typical AI agent stack. The declarative TypeScript SDK, built-in authentication patterns, and integrated tooling make it easy to move from experimentation to something deployable without stitching together multiple frameworks or infrastructure layers.',
  },
  {
    author: {
      name: 'Rafael Meller',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/6e0bc0d46ab3d84c6325b0ff3ce4de923124dd4d-1170x2532.png?rect=0,581,1170,1170&w=150&h=150',
    },
    text: 'My team used NitroStack to implement a chatbot and an MCP server, and the experience was extremely smooth. From project scaffolding to testing tools during development, the workflow was clear and efficient. NitroStack simplifies the process of building and deploying MCP and chat-based applications, saving our team a significant amount of development time and effort.',
  },
  {
    author: {
      name: 'Sharma S S',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/02548f41cc54c0c80f245d745cd7b8a5193a8d50-960x1280.jpg?rect=142,126,815,815&w=150&h=150',
    },
    text: 'The AI follows the system prompt and picks the right tools without extra glue. NitroStack made it easy to ship an MCP app that feels like a real product. It helped us built an employee resource and staffing platform within 2 days.',
  },
  {
    author: {
      name: 'Shubham Singh',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/271337b20423f59c64b376bbe7df8be971893639-107x145.png?rect=0,2,107,107&w=150&h=150',
    },
    text: 'This is a fantastic tool for creating MCP servers. I previously spent a lot of time hacking together various libraries just to get a simple server running, but now it’s a breeze. The development experience feels very similar to NestJS; as a result, the entire codebase is much better structured and far more maintainable.',
  },
  {
    author: {
      name: 'Charumathi',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/2fa4f0511ca1ec9f276696d4d8f0c63ecde1cc98-3060x4080.jpg?rect=532,1124,1884,1884&w=150&h=150',
    },
    text: 'While building InsureMate’s AI recommendation workflows, NitroStudio’s Ops Canvas gave us instant visibility into our pipelines and API calls. Instead of digging through logs, we could visually trace the entire flow and identify bottlenecks in seconds. Debugging and optimizing the system became dramatically faster.',
  },
  {
    author: {
      name: 'Anand Shirahatti',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/a5689b1e3bb87dfe7ec06083d25e19645c5af14c-1600x1472.jpg?rect=180,0,1259,1259&w=150&h=150',
    },
    text: 'My experience with NitroStack.ai was positive. It provides a structured framework for building scalable AI tools. The modular architecture organizes large projects well, and decorator-based development reduces boilerplate and improves readability.',
  },
  {
    author: {
      name: 'Sachin Deshpande',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/5c6f43849c3b20a0a5ce6297cfc2f403baba82c1-1435x1462.png?rect=0,14,1435,1435&w=150&h=150',
    },
    text: 'I built CommitGuard, an MCP app for evaluating commitment-time risk across production, supplier, workforce, and finance domains using NitroStack. I liked how practical it feels for real development, the TypeScript-first approach and decorators make structuring MCP tools and keeping business logic clean.',
  },
  {
    author: {
      name: 'Chetan Kumar',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/db98d382c983af985aa90e0bfefb4c70b678dd77-618x670.png?rect=0,26,618,618&w=150&h=150',
    },
    text: 'As a Project Manager without a technical background, building functional AI apps felt out of reach. NitroStack changed that. In a recent hackathon, I read the docs and deployed a working MCP widget in under an hour, turning complex AI integrations into a fast, seamless prototyping experience.',
  },
  {
    author: {
      name: 'Gayathri M Nair',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/1418164540aa1cf65a20482783c8be13b9439660-2304x4096.jpg?rect=142,679,1936,1936&w=150&h=150',
    },
    text: 'As a Product Manager, one of the biggest challenges has always been the gap between product ideas and the engineering effort required to bring AI features to life. Nitro Stack significantly reduces that gap.',
  },
  {
    author: {
      name: 'S ASHWIN',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/1c99d9830a5be633145f5c95d6acbf7393cad44b-512x512.jpg?rect=107,0,300,300&w=150&h=150',
    },
    text: 'NitroStack made building the MCP workflows very straightforward. Was able to set up the tools, debug flows visually, and ship a working prototype much faster than expected. It really simplified the entire development process',
  },
  {
    author: {
      name: 'Heenakousar M Makandar',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/00dbad5b469c5ece2943b5cccffa651f67e772e8-1874x2256.jpg?rect=45,0,1784,1784&w=150&h=150',
    },
    text: 'NitroStack is a game-changer for building AI-powered apps. It allowed us to bridge the gap between complex multi-agent analysis and human-in-the-loop approval seamlessly. The decorator-based architecture made exposing tools and resources incredibly intuitive, letting us focus on the core logic rather than the plumbing.',
  },
  {
    author: {
      name: 'Navarathinam',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/01e534f062b52cf313b6230fba440a0aa8a891ea-529x528.png?rect=1,0,528,528&w=150&h=150',
    },
    text: "I've been using Nitrostack to develop MCP tools, and the experience has been great. The design process is straightforward, and tool integration works smoothly without complications. If you already have an idea for a tool, it doesn’t take much time to build it. In fact, you can develop a functional MCP tool in around 30 minutes using Nitrostack.",
  },
  {
    author: {
      name: 'Suresh',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/fe3fb0c5f703bca4a9df3435b2a5e9e938e0e5e0-960x453.jpg?rect=248,0,356,356&w=150&h=150',
    },
    text: 'As a developer, Nitrostack makes application development much smoother. The platform provides a clean workflow, good tooling, and strong support for modern technologies. It significantly reduces development complexity and improves productivity.',
  },
  {
    author: {
      name: 'Geetha B',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/1ff0b9e5aa20941eb66734a641d4fb7c628df958-1030x1886.jpg?rect=0,176,1030,1030&w=150&h=150',
    },
    text: 'NitroStack gave us a fast path to a working MCP server with tools, resources, prompts, and widgets, strong local dev DX, and a clear, type-safe structure that matched how we wanted to build InsureMate.',
  },
  {
    author: {
      name: 'Y Bhavani Devi',
      handle: '',
      avatar:
        'https://cdn.sanity.io/images/nrm18ae7/production/41e55c7caa520d4aab516b36733a0be221de6461-542x632.jpg?rect=5,0,533,533&w=150&h=150',
    },
    text: 'NitroStack looks like a helpful framework for building AI tools. The setup and overall architecture seem simple and easy to follow, which should make development and testing quicker for developers. It also looks like a nice way to organize and manage AI workflows.',
  },
];
