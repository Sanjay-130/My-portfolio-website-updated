import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, Github, ExternalLink, ChevronDown, ChevronUp, Sparkles, Code2, Gamepad2, Brain, Car, Hand, Users, BookOpen, Briefcase } from 'lucide-react';
import { staggerContainer, staggerItem } from '../utils/animations';

const Projects = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [showAllProjects, setShowAllProjects] = useState(false);

    // Top projects from resume
    const featuredProjects = [
        {
            title: 'Smart MoniterAI',
            subtitle: 'AI-Powered Exam Proctoring System',
            description: 'Built a full-stack AI proctoring web app with real-time monitoring, JWT-based authentication, and role-based access control (student / manager / admin). Implemented exam creation, submission, and automated result evaluation. Integrated TensorFlow.js for in-browser AI inference; ensured data integrity and system reliability through structured debugging and end-to-end testing.',
            tech: ['MERN Stack', 'TensorFlow.js', 'JWT', 'MongoDB', 'RBAC'],
            date: 'Oct 2025',
            github: 'https://github.com/Sanjay-130/Smart-Moniter-AI',
            icon: Brain,
            color: 'from-purple-500/20 to-pink-500/20',
            iconColor: 'from-purple-500 to-pink-500'
        },
        {
            title: 'Chaos Chess',
            subtitle: 'Scrambled Multiplayer Chess Variant',
            description: 'Developed a real-time multiplayer chess application with a custom game engine featuring randomized piece movement, private rooms, spectators, and configurable time controls. Implemented WebSocket-based synchronization, server-side move validation, and responsive UI, deploying the frontend on Vercel and backend on Render.',
            tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'Socket.IO', 'Tailwind CSS', 'Vite'],
            date: 'Jul 2026',
            github: 'https://github.com/Sanjay-130/Chaos-Chess',
            live: 'https://chaos-chess-client-521e.vercel.app',
            icon: Gamepad2,
            color: 'from-green-500/20 to-emerald-500/20',
            iconColor: 'from-green-500 to-emerald-500'
        },
        {
            title: 'ATM Machine',
            subtitle: 'Java Console Application',
            description: 'Developed a banking system in Java using strong OOP principles with MySQL integration via JDBC; implemented login, balance enquiry, deposit, withdrawal, and fund transfers with real-time DB consistency.',
            tech: ['Java', 'OOP', 'MySQL', 'JDBC', 'XAMPP'],
            date: 'Jan 2025',
            github: 'https://github.com/Sanjay-130/Java-ATM-Console-App',
            icon: Code2,
            color: 'from-blue-500/20 to-cyan-500/20',
            iconColor: 'from-blue-500 to-cyan-500'
        },
    ];

    // Selected GitHub projects (shown on "View All")
    const githubProjects = [
        {
            title: 'Super Car Selling Website',
            description: 'A full-stack Super & Luxury Car Selling Website with smooth UI, animations, admin panel, contact form, and test drive booking.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
            github: 'https://github.com/Sanjay-130/Super-Car-Selling-Website',
            icon: Car,
            language: 'JavaScript',
            iconColor: 'from-orange-500 to-red-500'
        },
        {
            title: 'Gesture Controller – Subway Surfers',
            description: 'Control Subway Surfers using hand gestures via your webcam! Real-time AI tracking powered by Python, OpenCV & MediaPipe.',
            tech: ['Python', 'OpenCV', 'MediaPipe'],
            github: 'https://github.com/Sanjay-130/Controller-SUBWAY-SURFS',
            icon: Hand,
            language: 'Python',
            iconColor: 'from-yellow-500 to-orange-500'
        },
        {
            title: 'Gesture Controller – Hill Climb Racing',
            description: 'Play Hill Climb Racing with just your hand gestures! Powered by Python, OpenCV & MediaPipe for real-time gesture control.',
            tech: ['Python', 'OpenCV', 'MediaPipe'],
            github: 'https://github.com/Sanjay-130/Controller-HILL-CLIMB',
            icon: Hand,
            language: 'Python',
            iconColor: 'from-teal-500 to-cyan-500'
        },
        {
            title: 'Night Detective – Village Mystery',
            description: 'A real-time multiplayer social deduction game where players receive secret roles and compete through strategy, deception, and teamwork.',
            tech: ['JavaScript', 'Node.js', 'Socket.IO'],
            github: 'https://github.com/Sanjay-130/Night-Detective-Village-Mystery',
            icon: Users,
            language: 'JavaScript',
            iconColor: 'from-indigo-500 to-purple-500'
        },
        {
            title: 'Werewolf Dice',
            description: 'A lightweight web app that randomly assigns secret roles for the Werewolf party game. Configure players, werewolves, doctor, and seer.',
            tech: ['JavaScript', 'HTML5', 'CSS3'],
            github: 'https://github.com/Sanjay-130/were-wolf-dice',
            live: 'https://were-wolf-dice.vercel.app',
            icon: Gamepad2,
            language: 'JavaScript',
            iconColor: 'from-red-500 to-pink-500'
        },
        {
            title: 'HR Recruiter Intelligence Platform',
            description: 'An HR recruiting intelligence platform for streamlining the recruitment process with data-driven insights.',
            tech: ['TypeScript', 'React'],
            github: 'https://github.com/Sanjay-130/HR-Recruiter-Intelligence-Platform',
            icon: Briefcase,
            language: 'TypeScript',
            iconColor: 'from-sky-500 to-blue-500'
        },
        {
            title: 'Blog Website',
            description: 'A modern blog website project built with JavaScript for sharing content and articles.',
            tech: ['JavaScript', 'Node.js'],
            github: 'https://github.com/Sanjay-130/Blog-website',
            icon: BookOpen,
            language: 'JavaScript',
            iconColor: 'from-emerald-500 to-green-500'
        },
    ];

    return (
        <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-900"></div>

            <motion.div
                ref={ref}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                className="container mx-auto px-6 relative z-10"
            >
                <motion.div variants={staggerItem} className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-4">
                        <Folder className="w-4 h-4 text-primary-500" />
                        <span className="text-sm text-gray-300">Portfolio</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A selection of projects showcasing my skills and passion for development
                    </p>
                </motion.div>

                {/* Featured Projects (from Resume) */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={staggerItem}
                            whileHover={{ y: -8 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="glass-dark rounded-2xl overflow-hidden border border-white/10 relative hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                                {/* Project Header with Icon */}
                                <div className={`relative h-48 bg-gradient-to-br ${project.color} overflow-hidden flex items-center justify-center`}>
                                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.iconColor} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                                        <project.icon className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute top-4 right-4 flex items-center gap-1.5">
                                        <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                                        <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider">Resume Project</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                                </div>

                                {/* Project Info */}
                                <div className="p-8 flex-grow flex flex-col">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-100 group-hover:text-primary-400 transition-colors tracking-tight">
                                                {project.title}
                                            </h3>
                                            <p className="text-primary-500/90 font-medium text-sm mt-1">{project.subtitle}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2.5 glass rounded-xl hover:bg-primary-500 text-primary-400 hover:text-white transition-all duration-300"
                                                title="View on GitHub"
                                            >
                                                <Github className="w-5 h-5" />
                                            </a>
                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2.5 glass rounded-xl hover:bg-green-500 text-green-400 hover:text-white transition-all duration-300"
                                                    title="View Live"
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-gray-500 text-xs font-medium mb-4 uppercase tracking-widest">{project.date}</p>

                                    <p className="text-gray-400 leading-relaxed mb-6 flex-grow text-sm">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tech.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-white/5 text-gray-400 rounded-md border border-white/5 group-hover:border-primary-500/30 group-hover:text-primary-400 transition-colors duration-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Projects Button */}
                <motion.div variants={staggerItem} className="text-center mt-16">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAllProjects(!showAllProjects)}
                        className="inline-flex items-center gap-3 px-8 py-4 glass-dark rounded-full border border-white/10 hover:border-primary-500/50 text-gray-300 hover:text-primary-400 transition-all duration-300 text-lg font-medium group"
                    >
                        <Github className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                        {showAllProjects ? 'Show Less' : 'View All Projects'}
                        {showAllProjects ? (
                            <ChevronUp className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                        ) : (
                            <ChevronDown className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                        )}
                    </motion.button>
                </motion.div>

                {/* GitHub Projects Grid (expanded) */}
                <AnimatePresence>
                    {showAllProjects && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <div className="pt-12">
                                <div className="text-center mb-10">
                                    <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">
                                        More <span className="gradient-text">GitHub Projects</span>
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        Explore more of my work on GitHub
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                                    {githubProjects.map((project, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.08, duration: 0.4 }}
                                            whileHover={{ y: -5 }}
                                            className="group relative"
                                        >
                                            <div className="glass-dark rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                                                {/* Header */}
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${project.iconColor} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                                        <project.icon className="w-5 h-5 text-white" />
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <a
                                                            href={project.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="p-2 glass rounded-lg hover:bg-primary-500 text-primary-400 hover:text-white transition-all duration-300"
                                                            title="View on GitHub"
                                                        >
                                                            <Github className="w-4 h-4" />
                                                        </a>
                                                        {project.live && (
                                                            <a
                                                                href={project.live}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="p-2 glass rounded-lg hover:bg-green-500 text-green-400 hover:text-white transition-all duration-300"
                                                                title="View Live"
                                                            >
                                                                <ExternalLink className="w-4 h-4" />
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Content */}
                                                <h4 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-primary-400 transition-colors">
                                                    {project.title}
                                                </h4>
                                                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                                                    {project.description}
                                                </p>

                                                {/* Footer */}
                                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {project.tech.slice(0, 3).map((tech, techIndex) => (
                                                            <span
                                                                key={techIndex}
                                                                className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/5 text-gray-500 rounded border border-white/5 group-hover:text-primary-400/70 transition-colors"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <span className="text-[10px] font-medium text-gray-600 uppercase tracking-wider">
                                                        {project.language}
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* GitHub Profile Link */}
                                <div className="text-center mt-10">
                                    <a
                                        href="https://github.com/Sanjay-130"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-400 transition-colors duration-300"
                                    >
                                        <Github className="w-4 h-4" />
                                        View all repositories on GitHub →
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};

export default Projects;
