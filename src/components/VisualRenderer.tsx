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

const ImageCard = ({ src, alt, overlay = true }: { src: string; alt: string; overlay?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="w-full h-full flex items-center justify-center overflow-hidden relative"
  >
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover"
    />
    {overlay && (
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
    )}
  </motion.div>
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

const introImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
];

const IntroVisuals = ({ index }: { index: number }) => {
  return <ImageCard src={introImages[index] || introImages[0]} alt="Vibe Coding concept" />;
};

const processImages = [
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
];

const ProcessVisuals = ({ index }: { index: number }) => {
  if (index === 1) {
    return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Create a modern dashboard UI with a sidebar." delay={0.2} />
        <ChatBubble text="Make it dark mode by default." delay={1.2} />
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="flex justify-center">
        <CodeBlock lines={[
          "<span class='text-pink-400'>import</span> { useState } <span class='text-pink-400'>from</span> <span class='text-green-400'>'react'</span>;",
          "",
          "<span class='text-pink-400'>export default function</span> <span class='text-blue-400'>Dashboard</span>() {",
          "  <span class='text-pink-400'>return</span> (",
          "    <span class='text-slate-400'>&lt;</span><span class='text-blue-400'>div</span><span class='text-slate-400'>&gt;</span>...",
        ]} />
      </div>
    );
  }
  return <ImageCard src={processImages[index] || processImages[0]} alt="Development process" />;
};

const githubImages = [
  "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80",
  "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80"
];

const GithubVisuals = ({ index }: { index: number }) => {
  if (index === 1) {
    return (
      <div className="w-full max-w-sm bg-slate-900 rounded-xl border border-slate-700 p-4 font-mono text-sm text-slate-300">
        <div className="flex items-center mb-2"><Folder size={16} className="mr-2 text-blue-400"/> src/</div>
        <div className="flex items-center mb-2 ml-4"><FileCode2 size={16} className="mr-2 text-yellow-400"/> App.tsx</div>
        <div className="flex items-center mb-2 ml-4"><FileCode2 size={16} className="mr-2 text-yellow-400"/> index.css</div>
        <div className="flex items-center mb-2"><FileText size={16} className="mr-2 text-slate-400"/> package.json</div>
        <div className="flex items-center"><FileText size={16} className="mr-2 text-slate-400"/> README.md</div>
      </div>
    );
  }
  return <ImageCard src={githubImages[index] || githubImages[0]} alt="GitHub workflow" />;
};

const supabaseImages = [
  "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
];

const SupabaseVisuals = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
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
  }
  return <ImageCard src={supabaseImages[index] || supabaseImages[0]} alt="Backend and database" />;
};

const traeImages = [
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80"
];

const TraeVisuals = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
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
  }
  if (index === 2) {
    return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Can you explain this function?" delay={0.2} />
        <ChatBubble text="Sure! This function fetches user data from the Supabase database and updates the local state." isAI={true} delay={1.2} />
      </div>
    );
  }
  return <ImageCard src={traeImages[index] || traeImages[0]} alt="IDE workspace" />;
};

const mcpImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80"
];

const McpVisuals = ({ index }: { index: number }) => {
  return <ImageCard src={mcpImages[index] || mcpImages[0]} alt="MCP and integrations" />;
};

const llmImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  "https://images.unsplash.com/photo-1676299081847-5c53d8a0dc72?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80"
];

const LlmVisuals = ({ index }: { index: number }) => {
  if (index === 5) {
    return (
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
  }
  return <ImageCard src={llmImages[index] || llmImages[0]} alt="Large Language Models" />;
};

const workersImages = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
];

const WorkersVisuals = ({ index }: { index: number }) => {
  if (index === 1) {
    return (
      <div className="relative w-full h-48 flex items-center justify-center">
        <Globe size={120} className="text-slate-700 opacity-50" />
        <motion.div
          className="absolute"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Zap size={32} className="text-yellow-400" />
        </motion.div>
      </div>
    );
  }
  return <ImageCard src={workersImages[index] || workersImages[0]} alt="Edge computing" />;
};

const pagesImages = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
];

const PagesVisuals = ({ index }: { index: number }) => {
  if (index === 1) {
    return (
      <div className="flex items-center justify-center space-x-8">
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <GitBranch size={32} className="text-orange-400" />
        </div>
        <motion.div animate={{ x: [-10, 10, -10] }} transition={{ duration: 2, repeat: Infinity }}>
          <Link size={24} className="text-slate-500" />
        </motion.div>
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <Globe size={32} className="text-cyan-400" />
        </div>
      </div>
    );
  }
  return <ImageCard src={pagesImages[index] || pagesImages[0]} alt="Deployment" />;
};

const exampleImages = [
  "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
];

const ExampleVisuals = ({ index }: { index: number }) => {
  if (index === 1) {
    return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Create a modern To-Do list UI using Tailwind CSS." delay={0.2} />
        <ChatBubble text="I've generated the UI. You can see the input field and task list." isAI={true} delay={1.2} />
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="relative w-full h-32 flex items-center justify-center">
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <Layout size={32} className="text-blue-400" />
        </div>
        <motion.div 
          animate={{ x: [-10, 10, -10] }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="mx-4"
        >
          <Link size={24} className="text-emerald-400" />
        </motion.div>
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <Database size={32} className="text-emerald-400" />
        </div>
      </div>
    );
  }
  return <ImageCard src={exampleImages[index] || exampleImages[0]} alt="Real example walkthrough" />;
};

const agentImages = [
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
];

const AgentVisuals = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
      <div className="flex items-center justify-center space-x-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Bot size={80} className="text-rose-400" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Terminal size={48} className="text-slate-400" />
        </motion.div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="w-full max-w-md bg-slate-900 rounded-xl border border-slate-700 overflow-hidden font-mono text-sm">
        <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-4 text-slate-400 text-xs">Terminal - claude</span>
        </div>
        <div className="p-4 text-slate-300">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <span className="text-emerald-400">$</span> claude
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-2">
            <span className="text-rose-400">Claude Code</span> is ready.
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-2 text-slate-500">
            What would you like to build?
          </motion.div>
        </div>
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="flex flex-col items-center space-y-4">
        {['Understand', 'Plan', 'Execute', 'Observe', 'Adjust'].map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-center space-x-3"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              ['bg-blue-500/20 text-blue-400', 'bg-purple-500/20 text-purple-400', 'bg-green-500/20 text-green-400', 'bg-yellow-500/20 text-yellow-400', 'bg-rose-500/20 text-rose-400'][i]
            }`}>
              {i + 1}
            </div>
            <span className="text-slate-300">{step}</span>
            {i < 4 && <span className="text-slate-600">→</span>}
          </motion.div>
        ))}
      </div>
    );
  }
  if (index === 5) {
    return (
      <div className="flex items-center justify-center space-x-4">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="p-4 bg-slate-800 rounded-xl border border-slate-700"
        >
          <RefreshCw size={32} className="text-emerald-400" />
        </motion.div>
        <span className="text-slate-500">→</span>
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <GitCommit size={32} className="text-blue-400" />
        </div>
        <span className="text-slate-500">→</span>
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <Zap size={32} className="text-yellow-400" />
        </div>
      </div>
    );
  }
  if (index === 10) {
    return (
      <div className="w-full max-w-md flex flex-col">
        <ChatBubble text="Build me a full-stack app with user auth, dashboard, and API." delay={0.2} />
        <ChatBubble text="I'll create the project structure, set up auth, build the dashboard, and deploy it." isAI={true} delay={1.2} />
      </div>
    );
  }
  return <ImageCard src={agentImages[index] || agentImages[0]} alt="Agentic Coding with Claude Code" />;
};

const summaryImages = [
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80"
];

const SummaryVisuals = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
      <div className="flex flex-wrap gap-4 justify-center max-w-2xl">
        {['Vibe Coding', 'GitHub', 'Supabase', 'Claude Code', 'Cloudflare Pages'].map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.15 }}
            className={`p-4 rounded-xl border ${
              ['border-purple-500/30 bg-purple-500/10', 'border-orange-500/30 bg-orange-500/10', 'border-emerald-500/30 bg-emerald-500/10', 'border-rose-500/30 bg-rose-500/10', 'border-cyan-500/30 bg-cyan-500/10'][i]
            }`}
          >
            <div className="text-2xl font-bold text-slate-300">{item}</div>
          </motion.div>
        ))}
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="flex items-center justify-center space-x-6">
        {['Be Specific', 'Review Code', 'Test Everything', 'Deploy Often'].map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col items-center"
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              ['bg-blue-500/20 text-blue-400', 'bg-green-500/20 text-green-400', 'bg-yellow-500/20 text-yellow-400', 'bg-rose-500/20 text-rose-400'][i]
            }`}>
              {['✓', '👀', '✓', '🚀'][i]}
            </div>
            <span className="text-slate-300 mt-2">{item}</span>
          </motion.div>
        ))}
      </div>
    );
  }
  if (index === 4) {
    return (
      <div className="flex items-center justify-center space-x-4">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="p-4 bg-slate-800 rounded-xl border border-slate-700"
        >
          <FileText size={32} className="text-blue-400" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="p-4 bg-slate-800 rounded-xl border border-slate-700"
        >
          <PlayCircle size={32} className="text-red-400" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="p-4 bg-slate-800 rounded-xl border border-slate-700"
        >
          <Users size={32} className="text-emerald-400" />
        </motion.div>
      </div>
    );
  }
  if (index === 5) {
    return (
      <div className="flex flex-col items-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <Zap size={64} className="text-amber-400 mx-auto" />
          <div className="text-3xl font-bold text-amber-400 mt-4">You're Ready!</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-slate-400"
        >
          Your journey begins now
        </motion.div>
      </div>
    );
  }
  return <ImageCard src={summaryImages[index] || summaryImages[0]} alt="Summary & Next Steps" />;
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
      {chapterId === 'agent' && <AgentVisuals index={slideIndex} />}
      {chapterId === 'summary' && <SummaryVisuals index={slideIndex} />}
    </div>
  );
}
