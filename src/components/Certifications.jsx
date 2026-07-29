import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BadgeCheck, ExternalLink, Sparkles } from 'lucide-react';
import { staggerContainer, staggerItem } from '../utils/animations';

const Certifications = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const certifications = [
        {
            title: 'Use Generative AI for Software Development',
            issuer: 'IBM SkillsBuild',
            description: 'Comprehensive certification covering the application of Generative AI techniques in software development workflows, including AI-assisted coding, prompt engineering, and leveraging AI tools for building, testing, and deploying software.',
            skills: ['Generative AI', 'Prompt Engineering', 'AI-Assisted Development', 'Software Engineering'],
            color: 'from-pink-500 to-rose-400',
            bgColor: 'from-pink-500/10 to-rose-400/10',
            borderColor: 'border-pink-500/20 hover:border-pink-400/40',
        },
    ];

    return (
        <section id="certifications" className="py-20 md:py-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

            <motion.div
                ref={ref}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                className="container mx-auto px-6 relative z-10"
            >
                <motion.div variants={staggerItem} className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-4">
                        <BadgeCheck className="w-4 h-4 text-primary-500" />
                        <span className="text-sm text-gray-300">Credentials</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        Certifi<span className="gradient-text">cations</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Professional certifications that validate my skills and expertise
                    </p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            variants={staggerItem}
                            whileHover={{ y: -5 }}
                            className="group relative"
                        >
                            {/* Glow */}
                            <div className={`absolute -inset-2 bg-gradient-to-br ${cert.bgColor} rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className={`glass-dark rounded-2xl overflow-hidden border ${cert.borderColor} relative transition-all duration-300`}>
                                {/* Top Gradient Bar */}
                                <div className={`h-1.5 w-full bg-gradient-to-r ${cert.color}`} />

                                <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                                    {/* IBM Badge Icon */}
                                    <div className="flex-shrink-0">
                                        <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-2xl shadow-pink-500/20 group-hover:scale-105 transition-transform duration-500`}>
                                            <div className="text-center">
                                                <span className="text-white font-black text-lg tracking-tight block leading-none">IBM</span>
                                                <span className="text-white/80 text-[9px] font-semibold uppercase tracking-widest block mt-1">SkillsBuild</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-grow">
                                        <div className="flex items-start justify-between gap-4 mb-3">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Sparkles className="w-4 h-4 text-pink-400" />
                                                    <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">{cert.issuer}</span>
                                                </div>
                                                <h3 className="text-2xl font-bold text-gray-100 group-hover:text-pink-400 transition-colors tracking-tight">
                                                    {cert.title}
                                                </h3>
                                            </div>
                                            <div className="flex-shrink-0">
                                                <BadgeCheck className="w-8 h-8 text-pink-400 group-hover:scale-110 transition-transform" />
                                            </div>
                                        </div>

                                        <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                                            {cert.description}
                                        </p>

                                        {/* Skills */}
                                        <div className="flex flex-wrap gap-2">
                                            {cert.skills.map((skill, skillIndex) => (
                                                <span
                                                    key={skillIndex}
                                                    className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-pink-500/10 text-pink-300/80 rounded-md border border-pink-500/20 group-hover:border-pink-400/40 group-hover:text-pink-300 transition-colors duration-300"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Certifications;
