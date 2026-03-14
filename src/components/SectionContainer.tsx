import { ReactNode } from 'react';

interface SectionContainerProps {
    children: ReactNode;
    className?: string;
    id?: string;
    phase?: 'germination' | 'emergence' | 'vitality' | 'maturity' | 'night';
}

export const SectionContainer = ({ children, className = '', id, phase }: SectionContainerProps) => {
    const phaseStyles = {
        germination: 'bg-gradient-to-b from-black via-[#0f0a08] to-[#1a120e]',
        emergence: 'bg-gradient-to-b from-[#1a120e] to-[#0f1712]',
        vitality: 'bg-gradient-to-b from-[#0f1712] via-[#14231b] to-[#1a2c22]',
        maturity: 'bg-gradient-to-b from-[#1a2c22] to-[#0f1712]', // Transition back to night/dark for finale
        night: 'bg-gradient-to-b from-[#0f1712] to-black',
    };

    const currentPhaseClass = phase ? phaseStyles[phase] : '';

    return (
        <section id={id} className={`relative min-h-screen w-full flex flex-col justify-center overflow-hidden ${currentPhaseClass} ${className}`}>
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
                {children}
            </div>
        </section>
    );
};
