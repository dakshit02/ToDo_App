import React from 'react'

const Navbar = () => {
    return (
        <nav>
            <ul className='flex justify-between p-4 bg-violet-500 text-amber-50 font-medium w-full '>
                <div className='logo'>iTask</div>
                <ul className='flex gap-8 '>
                    <li>Home</li>
                    <li>Your Task</li>
                </ul>

            </ul>
        </nav>
    )
}

export default Navbar
