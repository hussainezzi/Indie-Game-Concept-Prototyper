import React from 'react';

// Simple SVG icons as React components
const LightbulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const DocumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LandscapeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const workflowSteps = [
    { icon: <LightbulbIcon />, title: '1. Your Idea', description: 'Start with a simple game concept.' },
    { icon: <DocumentIcon />, title: '2. AI Pitch', description: 'Generate a detailed game pitch.' },
    { icon: <UserIcon />, title: '3. Create Cast', description: 'Visualize characters and their stories.' },
    { icon: <LandscapeIcon />, title: '4. Build World', description: 'Generate environments to set the mood.' },
];

export const WorkflowTutorial: React.FC = () => {
    return (
        <div className="mt-12 mb-4 p-4 rounded-lg bg-black/10">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {workflowSteps.map((step, index) => (
                    <React.Fragment key={index}>
                        <div className="flex flex-col items-center text-center p-2 max-w-[180px] md:max-w-[150px] lg:max-w-[180px]">
                            <div className="p-3 mb-3 text-[#e040fb] bg-[#3b3b4d]/50 rounded-full border-2 border-[#e040fb]/30">
                                {step.icon}
                            </div>
                            <h3 className="font-bold text-md text-gray-200">{step.title}</h3>
                            <p className="mt-1 text-sm text-gray-400">{step.description}</p>
                        </div>
                        {index < workflowSteps.length - 1 && (
                             <div className="w-px h-12 md:w-16 lg:w-24 md:h-px bg-gradient-to-r from-[#e040fb]/50 to-[#00f2fe]/50 mx-2"></div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};