import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Code2, GitBranch, Database, Terminal, Wrench, 
  BrainCircuit, Zap, Globe, PlayCircle, User, Rocket, Clapperboard, 
  Waves, Users, Lightbulb, MessageSquare, Search, RefreshCw, Bug, 
  Box, Folder, GitCommit, GitMerge, ShieldAlert, Server, Lock, 
  FileText, ZapIcon, Layout, Bot, FileCode2, Link, ShieldCheck, 
  Cpu, LayoutTemplate, Key, Cuboid, ListTodo, LogIn
} from 'lucide-react';

interface VisualRendererProps {
  chapterId: string;
  slideIndex: number;
}

// --- Reusable Animated Components ---

const GlowingPath = ({ d, color = "#a855f7" }: { d: string, color?: string }) => (
  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0.2 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
    />
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="12"
      strokeLinecap="round"
      className="blur-md opacity-50"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
    />
  </svg>
);

const FloatingIcon = ({ icon: Icon, color, delay = 0, x = 0, y = 0, size = 48 }: any) => (
  <motion.div
    className={`absolute flex items-center justify-center rounded-2xl bg-slate-800/80 border border-slate-700 shadow-xl backdrop-blur-sm ${color}`}
    style={{ width: size * 1.5, height: size * 1.5, x, y }}
    animate={{ y: [y - 10, y + 10, y - 10] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <Icon size={size} />
  </motion.div>
);

const PulseCircle = ({ cx, cy, r, color }: any) => (
  <>
    <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke={color} strokeWidth="3" />
    <motion.circle
      cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="2"
      initial={{ scale: 1, opacity: 0.8 }}
      animate={{ scale: 2.5, opacity: 0 }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
    />
  </>
);

const CodeBlock = ({ lines }: { lines: string[] }) => (
  <div className="w-full max-w-md bg-slate-900 rounded-xl border border-slate-700 shadow-2xl overflow-hidden font-mono text-sm">
    <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
      <div className="flex space-x-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>
    </div>
    <div className="p-4 text-slate-300">
      {lines.map((line, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
          className="whitespace-pre"
        >
          <span className="text-slate-600 mr-4 select-none">{i + 1}</span>
          <span dangerouslySetInnerHTML={{ __html: line }} />
        </motion.div>
      ))}
    </div>
  </div>
);

const ChatBubble = ({ text, isAI = false, delay = 0 }: { text: string, isAI?: boolean, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, type: "spring" }}
    className={`flex w-full ${isAI ? 'justify-start' : 'justify-end'} mb-4`}
  >
    <div className={`max-w-[80%] p-4 rounded-2xl ${isAI ? 'bg-slate-800 text-slate-200 rounded-tl-sm border border-slate-700' : 'bg-blue-600 text-white rounded-tr-sm shadow-lg'}`}>
      {text}
    </div>
  </motion.div>
);

// --- Chapter Specific Visuals ---

const IntroVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return (
      <div className="relative w-full h-full flex items-center justify-center">
        <FloatingIcon icon={Sparkles} color="text-purple-400" size={64} />
        <GlowingPath d="M 100 150 Q 200 50 300 150 T 500 150" color="#a855f7" />
      </div>
    );
    case 1: return (
      <div className="flex items-center justify-center space-x-12">
        <FloatingIcon icon={Code2} color="text-slate-400" x={-80} />
        <motion.div animate={{ rotate: 180 }} transition={{ duration: 2, repeat: Infinity }}><RefreshCw size={32} className="text-purple-500" /></motion.div>
        <FloatingIcon icon={User} color="text-purple-400" x={80} />
      </div>
    );
    case 2: return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.div animate={{ y: [-20, -100], x: [20, 100], opacity: [1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute">
          <Rocket size={64} className="text-purple-500" />
        </motion.div>
        <Rocket size={64} className="text-purple-400" />
      </div>
    );
    case 3: return <div className="flex justify-center"><FloatingIcon icon={Clapperboard} color="text-purple-400" size={80} /></div>;
    case 4: return <div className="flex justify-center"><FloatingIcon icon={Waves} color="text-purple-400" size={80} /></div>;
    case 5: return (
      <div className="flex justify-center space-x-8">
        <FloatingIcon icon={Layout} color="text-pink-400" delay={0} />
        <FloatingIcon icon={Users} color="text-blue-400" delay={0.2} />
        <FloatingIcon icon={Rocket} color="text-purple-400" delay={0.4} />
      </div>
    );
    default: return null;
  }
};

const ProcessVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={Lightbulb} color="text-yellow-400" size={80} /></div>;
    case 1: return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Create a modern dashboard UI with a sidebar." delay={0.2} />
        <ChatBubble text="Make it dark mode by default." delay={1.2} />
      </div>
    );
    case 2: return (
      <div className="flex justify-center">
        <CodeBlock lines={[
          "<span class='text-pink-400'>import</span> { useState } <span class='text-pink-400'>from</span> <span class='text-green-400'>'react'</span>;",
          "",
          "<span class='text-pink-400'>export default function</span> <span class='text-blue-400'>Dashboard</span>() {",
          "  <span class='text-pink-400'>return</span> (",
          "    <span class='text-slate-400'>&lt;</span><span class='text-blue-400'>div</span> <span class='text-yellow-300'>className</span>=<span class='text-green-400'>\"flex h-screen bg-slate-950\"</span><span class='text-slate-400'>&gt;</span>",
          "      <span class='text-slate-400'>&lt;</span><span class='text-blue-400'>Sidebar</span> <span class='text-slate-400'>/&gt;</span>",
          "      <span class='text-slate-400'>&lt;</span><span class='text-blue-400'>MainContent</span> <span class='text-slate-400'>/&gt;</span>",
          "    <span class='text-slate-400'>&lt;/</span><span class='text-blue-400'>div</span><span class='text-slate-400'>&gt;</span>",
          "  );",
          "}"
        ]} />
      </div>
    );
    case 3: return <div className="flex justify-center"><FloatingIcon icon={Search} color="text-blue-400" size={80} /></div>;
    case 4: return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
          <RefreshCw size={100} className="text-blue-500" />
        </motion.div>
      </div>
    );
    case 5: return <div className="flex justify-center"><FloatingIcon icon={Bug} color="text-red-400" size={80} /></div>;
    case 6: return <div className="flex justify-center"><FloatingIcon icon={Box} color="text-green-400" size={80} /></div>;
    default: return null;
  }
};

const GithubVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={Folder} color="text-orange-400" size={80} /></div>;
    case 1: return (
      <div className="w-full max-w-sm bg-slate-900 rounded-xl border border-slate-700 p-4 font-mono text-sm text-slate-300">
        <div className="flex items-center mb-2"><Folder size={16} className="mr-2 text-blue-400"/> src/</div>
        <div className="flex items-center mb-2 ml-4"><FileCode2 size={16} className="mr-2 text-yellow-400"/> App.tsx</div>
        <div className="flex items-center mb-2 ml-4"><FileCode2 size={16} className="mr-2 text-yellow-400"/> index.css</div>
        <div className="flex items-center mb-2"><FileText size={16} className="mr-2 text-slate-400"/> package.json</div>
        <div className="flex items-center"><FileText size={16} className="mr-2 text-slate-400"/> README.md</div>
      </div>
    );
    case 2: return (
      <div className="relative w-full h-32 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 100">
          <line x1="50" y1="50" x2="350" y2="50" stroke="#334155" strokeWidth="4" />
          <PulseCircle cx="100" cy="50" r="8" color="#f97316" />
          <PulseCircle cx="200" cy="50" r="8" color="#f97316" />
          <PulseCircle cx="300" cy="50" r="8" color="#f97316" />
        </svg>
      </div>
    );
    case 3: return (
      <div className="relative w-full h-48 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
          <line x1="50" y1="150" x2="350" y2="150" stroke="#334155" strokeWidth="4" />
          <path d="M 150 150 C 200 150, 200 50, 250 50 L 350 50" fill="none" stroke="#3b82f6" strokeWidth="4" />
          <circle cx="100" cy="150" r="8" fill="#f97316" />
          <circle cx="250" cy="50" r="8" fill="#3b82f6" />
          <circle cx="300" cy="150" r="8" fill="#f97316" />
        </svg>
      </div>
    );
    case 4: return <div className="flex justify-center"><FloatingIcon icon={GitMerge} color="text-purple-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={ShieldAlert} color="text-red-400" size={80} /></div>;
    case 6: return <div className="flex justify-center"><FloatingIcon icon={Users} color="text-orange-400" size={80} /></div>;
    default: return null;
  }
};

const SupabaseVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return (
      <div className="flex items-center justify-center space-x-8">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 text-center">
          <Layout className="mx-auto mb-2 text-blue-400" size={32} />
          <span className="font-semibold text-slate-200">Frontend</span>
        </div>
        <motion.div animate={{ x: [-10, 10, -10] }} transition={{ duration: 2, repeat: Infinity }}>
          <Link size={24} className="text-slate-500" />
        </motion.div>
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 text-center">
          <Server className="mx-auto mb-2 text-emerald-400" size={32} />
          <span className="font-semibold text-slate-200">Backend</span>
        </div>
      </div>
    );
    case 1: return <div className="flex justify-center"><FloatingIcon icon={Database} color="text-emerald-400" size={80} /></div>;
    case 2: return <div className="flex justify-center"><FloatingIcon icon={Lock} color="text-emerald-400" size={80} /></div>;
    case 3: return <div className="flex justify-center"><FloatingIcon icon={ShieldCheck} color="text-emerald-400" size={80} /></div>;
    case 4: return <div className="flex justify-center"><FloatingIcon icon={Folder} color="text-emerald-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={ZapIcon} color="text-yellow-400" size={80} /></div>;
    case 6: return <div className="flex justify-center"><FloatingIcon icon={Globe} color="text-emerald-400" size={80} /></div>;
    default: return null;
  }
};

const TraeVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return (
      <div className="w-full max-w-lg h-64 bg-slate-900 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
        <div className="h-8 bg-slate-800 border-b border-slate-700 flex items-center px-4 space-x-2">
          <div className="w-3 h-3 rounded-full bg-slate-600"></div><div className="w-3 h-3 rounded-full bg-slate-600"></div><div className="w-3 h-3 rounded-full bg-slate-600"></div>
        </div>
        <div className="flex flex-1">
          <div className="w-1/4 bg-slate-800/50 border-r border-slate-700 p-2">
            <div className="h-2 w-16 bg-slate-700 rounded mb-2"></div>
            <div className="h-2 w-24 bg-slate-700 rounded mb-2"></div>
            <div className="h-2 w-20 bg-slate-700 rounded"></div>
          </div>
          <div className="flex-1 p-4">
            <div className="h-3 w-48 bg-blue-500/20 rounded mb-3"></div>
            <div className="h-3 w-64 bg-slate-700 rounded mb-3"></div>
            <div className="h-3 w-32 bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
    case 1: return <div className="flex justify-center"><FloatingIcon icon={Bot} color="text-yellow-400" size={80} /></div>;
    case 2: return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Can you explain this function?" delay={0.2} />
        <ChatBubble text="Sure! This function fetches user data from the Supabase database and updates the local state." isAI={true} delay={1.2} />
      </div>
    );
    case 3: return (
      <div className="w-full max-w-md bg-slate-900 p-4 rounded-xl border border-slate-700 font-mono text-sm">
        <span className="text-pink-400">const</span> <span className="text-blue-400">calculateTotal</span> = (items) =&gt; {'{'}
        <br/>
        &nbsp;&nbsp;<span className="text-pink-400">return</span> items.reduce(<motion.span initial={{opacity:0}} animate={{opacity:0.5}} transition={{delay:1}} className="text-slate-400 italic">(acc, item) =&gt; acc + item.price, 0</motion.span>);
        <br/>
        {'}'}
      </div>
    );
    case 4: return <div className="flex justify-center"><FloatingIcon icon={FileCode2} color="text-yellow-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={Wrench} color="text-yellow-400" size={80} /></div>;
    default: return null;
  }
};

const McpVisuals = ({ index }: { index: number }) => {
  const images = [
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", // MCP (AI network)
    "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80", // Figma
    "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80", // GitHub
    "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80", // Postgres
    "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80", // frontend-design
    "https://images.unsplash.com/photo-1618042164219-62c820f10723?w=800&q=80", // docx
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80"  // create
  ];

  return (
    <motion.div
      key={`mcp-visual-${index}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full flex items-center justify-center overflow-hidden rounded-2xl border border-slate-700 shadow-2xl bg-slate-900"
    >
      <img
        src={images[index] || images[0]}
        alt="Visual representation"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
      />
    </motion.div>
  );
};

const LlmVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={Cpu} color="text-indigo-400" size={80} /></div>;
    case 1: return <div className="flex justify-center"><FloatingIcon icon={MessageSquare} color="text-orange-400" size={80} /></div>;
    case 2: return <div className="flex justify-center"><FloatingIcon icon={Sparkles} color="text-emerald-400" size={80} /></div>;
    case 3: return <div className="flex justify-center"><FloatingIcon icon={Sparkles} color="text-blue-400" size={80} /></div>;
    case 4: return <div className="flex justify-center"><FloatingIcon icon={LayoutTemplate} color="text-indigo-400" size={80} /></div>;
    case 5: return (
      <div className="flex flex-wrap gap-2 justify-center max-w-sm">
        {['The', ' quick', ' brown', ' fox', ' jumps', ' over', ' the', ' lazy', ' dog'].map((token, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`px-3 py-1 rounded-md text-sm font-mono font-bold ${['bg-red-500/20 text-red-300', 'bg-blue-500/20 text-blue-300', 'bg-green-500/20 text-green-300', 'bg-yellow-500/20 text-yellow-300'][i % 4]}`}
          >
            {token}
          </motion.div>
        ))}
      </div>
    );
    case 6: return <div className="flex justify-center"><FloatingIcon icon={RefreshCw} color="text-indigo-400" size={80} /></div>;
    default: return null;
  }
};

const WorkersVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={Server} color="text-slate-400" size={80} /></div>;
    case 1: return (
      <div className="relative w-full h-48 flex items-center justify-center">
        <Globe size={120} className="text-slate-700 opacity-50" />
        <PulseCircle cx="150" cy="80" r="4" color="#eab308" />
        <PulseCircle cx="250" cy="120" r="4" color="#eab308" />
        <PulseCircle cx="180" cy="160" r="4" color="#eab308" />
        <PulseCircle cx="220" cy="60" r="4" color="#eab308" />
      </div>
    );
    case 2: return <div className="flex justify-center"><FloatingIcon icon={Zap} color="text-yellow-400" size={80} /></div>;
    case 3: return <div className="flex justify-center"><FloatingIcon icon={TrendingUpIcon} color="text-yellow-400" size={80} /></div>;
    case 4: return <div className="flex justify-center"><FloatingIcon icon={Key} color="text-yellow-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={Cuboid} color="text-yellow-400" size={80} /></div>;
    case 6: return <div className="flex justify-center"><FloatingIcon icon={Box} color="text-yellow-400" size={80} /></div>;
    default: return null;
  }
};

const TrendingUpIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
);

const PagesVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={Globe} color="text-cyan-400" size={80} /></div>;
    case 1: return (
      <div className="flex items-center justify-center space-x-8">
        <FloatingIcon icon={GitBranch} color="text-orange-400" size={48} />
        <motion.div animate={{ x: [-10, 10, -10] }} transition={{ duration: 2, repeat: Infinity }}>
          <Link size={24} className="text-slate-500" />
        </motion.div>
        <FloatingIcon icon={Globe} color="text-cyan-400" size={48} />
      </div>
    );
    case 2: return <div className="flex justify-center"><FloatingIcon icon={RefreshCw} color="text-cyan-400" size={80} /></div>;
    case 3: return <div className="flex justify-center"><FloatingIcon icon={Search} color="text-cyan-400" size={80} /></div>;
    case 4: return <div className="flex justify-center"><FloatingIcon icon={RefreshCw} color="text-cyan-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={ShieldCheck} color="text-cyan-400" size={80} /></div>;
    default: return null;
  }
};

const ExampleVisuals = ({ index }: { index: number }) => {
  switch (index) {
    case 0: return <div className="flex justify-center"><FloatingIcon icon={ListTodo} color="text-emerald-400" size={80} /></div>;
    case 1: return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Create a modern To-Do list UI using Tailwind CSS." delay={0.2} />
        <ChatBubble text="I've generated the UI. You can see the input field and task list." isAI={true} delay={1.2} />
      </div>
    );
    case 2: return <div className="flex justify-center"><FloatingIcon icon={Database} color="text-emerald-400" size={80} /></div>;
    case 3: return (
      <div className="relative w-full h-32 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 100">
          <line x1="100" y1="50" x2="300" y2="50" stroke="#10b981" strokeWidth="4" strokeDasharray="8 8" />
          <circle cx="100" cy="50" r="24" fill="#1e293b" stroke="#3b82f6" strokeWidth="4" />
          <circle cx="300" cy="50" r="24" fill="#1e293b" stroke="#10b981" strokeWidth="4" />
        </svg>
        <Layout className="absolute left-[76px] text-blue-400" size={24} />
        <Database className="absolute right-[276px] text-emerald-400" size={24} />
      </div>
    );
    case 4: return <div className="flex justify-center"><FloatingIcon icon={LogIn} color="text-emerald-400" size={80} /></div>;
    case 5: return <div className="flex justify-center"><FloatingIcon icon={Rocket} color="text-emerald-400" size={80} /></div>;
    default: return null;
  }
};

export default function VisualRenderer({ chapterId, slideIndex }: VisualRendererProps) {
  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center p-8">
      {chapterId === 'intro' && <IntroVisuals index={slideIndex} />}
      {chapterId === 'process' && <ProcessVisuals index={slideIndex} />}
      {chapterId === 'github' && <GithubVisuals index={slideIndex} />}
      {chapterId === 'supabase' && <SupabaseVisuals index={slideIndex} />}
      {chapterId === 'trae' && <TraeVisuals index={slideIndex} />}
      {chapterId === 'mcp' && <McpVisuals index={slideIndex} />}
      {chapterId === 'llm' && <LlmVisuals index={slideIndex} />}
      {chapterId === 'workers' && <WorkersVisuals index={slideIndex} />}
      {chapterId === 'pages' && <PagesVisuals index={slideIndex} />}
      {chapterId === 'example' && <ExampleVisuals index={slideIndex} />}
    </div>
  );
}
