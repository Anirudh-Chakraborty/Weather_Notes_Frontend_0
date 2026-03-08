import React from 'react';

import bgImage from "../assets/background.jpg";



const Layout = ({ sidebar, editor, weather }) => {
    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url(${bgImage})`
            }}
        >
            <div className="min-h-screen w-full flex bg-transparent p-4 md:p-6 lg:p-8 gap-6 z-10 relative box-border">


                {/* Sidebar - Collapsible on small screens, fixed width otherwise */}
                <aside className="hidden md:flex flex-col w-[260px] shrink-0 h-[calc(100vh-4rem)]">
                    {sidebar}
                </aside>

                {/* Main Content Area - Editor and Weather stack on tablets/mobile */}
                <main className="flex-1 flex flex-col xl:flex-row gap-6 h-[calc(100vh-4rem)]">
                    {/* Editor Area */}
                    <section className="flex-1 h-full min-h-[500px] xl:min-h-0">
                        {editor}
                    </section>

                    {/* Weather Panel - Stacks below editor on XL and smaller, next to it on 2XL if needed.
            Wait, the prompt says "Center - Editor, Right - Weather widget".
            Let's make Weather fixed width ~320px on desktop. */}
                    <aside className="w-full xl:w-[320px] shrink-0 h-auto xl:h-full">
                        {weather}
                    </aside>
                </main>
            </div>
        </div>
    );
};

export default Layout;
