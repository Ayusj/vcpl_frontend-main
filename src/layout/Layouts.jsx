import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header';
// import Footer from './Footer';
export default function Layouts({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    const handleOnClose = (e) => {
        if (e.target.id !== "dropdowns") {
            setIsHovered(false);
        }
    };
    return (
        <>
            <div className="flex h-screen overflow-hidden transition-all duration-300" onClick={handleOnClose}>
                {/* Sidebar */}
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
                    {/* Header */}
                    <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} isHovered={isHovered} setIsHovered={setIsHovered} />

                    {/* Body */}
                    <main id="defaultLayout" className="mt-[76px]">
                        <div className="sideRghtWrap">{children}</div>
                    </main>
                    {/* <Footer/> */}
                </div>
            </div>
        </>
    )
}
