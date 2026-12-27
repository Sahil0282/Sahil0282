// The stack, layer by layer. To add a tool: add it here and run
// `npm run build`. The drawing makes room for it.
// The second value is its name in simple-icons (https://simpleicons.org).
// Two tools have no icon there, so they get a small drawing of their own.
const neighbours = // FAISS: a point and its nearest neighbours
  '<path d="M12 12 5 6.5M12 12l7.5-4M12 12l-2.5 8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3.2"/><circle cx="5" cy="6.5" r="2.1"/><circle cx="19.5" cy="8" r="2.1"/><circle cx="9.5" cy="20" r="2.1"/><g opacity=".45"><circle cx="13" cy="2.5" r="1.5"/><circle cx="2.5" cy="15" r="1.5"/><circle cx="19.5" cy="18.5" r="1.5"/></g>';
const cloud = // AWS
  '<path d="M6.5 19.5a5.5 5.5 0 0 1-.7-10.95 7 7 0 0 1 13.3 1.55A4.75 4.75 0 0 1 18.75 19.5Z"/>';

export const layers = [
  { name: 'Interface', colour: ['#15181a', '#f3f5f6'], tools: [['React', 'React'], ['Next.js', 'Nextdotjs'], ['Tailwind', 'Tailwindcss'], ['HTML', 'Html5'], ['CSS', 'Css'], ['Bootstrap', 'Bootstrap'], ['Flutter', 'Flutter'], ['Vite', 'Vite'], ['React Flow', 'Xyflow'], ['Leaflet', 'Leaflet']] },
  { name: 'Server', colour: ['#2b7cab', '#8cc9ea'], tools: [['Node.js', 'Nodedotjs'], ['Express', 'Express'], ['FastAPI', 'Fastapi'], ['Django', 'Django']] },
  { name: 'AI', colour: ['#d2600f', '#ff8a3c'], tools: [['LangChain', 'Langchain'], ['LangGraph', 'Langgraph'], ['FAISS', neighbours], ['Ollama', 'Ollama'], ['Gemini', 'Googlegemini'], ['scikit-learn', 'Scikitlearn'], ['Claude Code', 'Claudecode'], ['MCP', 'Modelcontextprotocol']] },
  { name: 'Data', colour: ['#2b8a4d', '#4fb872'], tools: [['MongoDB', 'Mongodb'], ['PostgreSQL', 'Postgresql'], ['MySQL', 'Mysql'], ['Firebase', 'Firebase']] },
  { name: 'Languages', colour: ['#5b656b', '#9aa3a9'], tools: [['JavaScript', 'Javascript'], ['Python', 'Python'], ['Java', 'Openjdk'], ['C', 'C'], ['C++', 'Cplusplus'], ['PHP', 'Php']] },
  { name: 'Tools', colour: ['#5b656b', '#9aa3a9'], tools: [['Git', 'Git'], ['GitHub', 'Github'], ['Docker', 'Docker'], ['Linux', 'Linux'], ['Postman', 'Postman'], ['Vitest', 'Vitest']] },
  { name: 'Cloud', colour: ['#5b656b', '#9aa3a9'], tools: [['AWS', cloud], ['Vercel', 'Vercel'], ['Netlify', 'Netlify']] },
];
