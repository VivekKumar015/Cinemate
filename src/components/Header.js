import {useState, useEffect} from "react";

import { Link, NavLink, useNavigate } from "react-router-dom";

import Logo from "../assets/logo.jpeg";

export const Header = () => {

    const [hidden, setHidden] = useState(true);

    const [darkMode, setdarkMode] = useState(JSON.parse(localStorage.getItem("darkMode")) || false);

    const navigate = useNavigate();

    const handleSubmit = (event)=>{
        event.preventDefault();
        const queryTerm = event.target.search.value;
        event.target.reset();
        return navigate(`/search?q=${queryTerm}`);
    }

    useEffect(() =>{
        localStorage.setItem("darkMode", JSON.stringify(darkMode));

        if(darkMode){
            document.documentElement.classList.add('dark');
        }
        else{
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const activeClass= "text-base block py-2 pr-4 pl-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 dark:text-white";

    const inActiveClass ="text-base block py-2 pr-4 pl-3 text-heading rounded md:bg-transparent md:text-heading md:p-0 hover:text-blue-700 dark:text-white";
    return (
    <header>

        {/* <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default"> */}
        {/* <nav className="sticky top-0 z-20 bg-neutral-primary w-full start-0 border-b border-default"> */}
        <nav className=" bg-white border-b-2 border-gray-200
        sticky top-0 z-20 w-full
        bg-neutral-primary dark:bg-gray-900
        border-default dark:border-gray-700">


        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={Logo} className="h-7" alt="Cinemate Logo" />
            <span className="self-center text-2xl text-heading font-semibold whitespace-nowrap dark:text-white">Cinemate</span>
        </Link>

            {/* bydefault hidden */}
            <div id="mobile-nav" className="flex items-center md:order-2">

            <button onClick={()=> setdarkMode(!darkMode)} type="button" data-collapse-toggle="navbar-search" aria-controls="navbar-search" aria-expanded="false" className="flex items-center justify-center text-body hover:text-heading box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm w-10 h-10 focus:outline-none  dark:text-white">  
                {darkMode ? (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>) : (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>) }
            </button>

                <button onClick={() => setHidden(!hidden)} type="button" data-collapse-toggle="navbar-search" aria-controls="navbar-search" aria-expanded="false" className="flex items-center justify-center md:hidden text-body hover:text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm w-10 h-10 focus:outline-none  dark:text-white">
                <svg className="w-6 h-6" aria-hidden="true" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
                <span className="sr-only">Search</span>
                </button>
                <label htmlFor="input-group-1" className="sr-only">Your Email</label>
                <div className="relative hidden md:block">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-4 h-4 text-body" aria-hidden="true" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
                </div>

                <form onSubmit={handleSubmit}>
                    <input type="text" id="input-group-1" name="search" className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-2.5 py-2 shadow-xs placeholder:text-body" placeholder="Search" autoComplete="off" />
                </form>
                </div>
                <button onClick={() => setHidden(!hidden)} data-collapse-toggle="navbar-search" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary  dark:text-white" aria-controls="navbar-search">
                    <span className="sr-only">Open main menu</span>
                    <svg className="w-6 h-6" aria-hidden="true" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
                </button>
            </div>


            {/* <div className={`items-center justify-between ${hidden ? "hidden" : ""} w-full md:flex md:w-auto md:order-1`} id="navbar-search"> */}
           
            {/* for mobile header */}

            <div id="nav-links"
                className={`items-center justify-between ${
                    hidden ? "hidden" : ""
                } w-full md:flex md:w-auto md:order-1`}>

                <div className="relative mt-3 md:hidden">   
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-4 h-4 text-body" aria-hidden="true" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <input type="text" id="input-group-1" name="Serch" className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-2.5 py-2 shadow-xs placeholder:text-body" placeholder="Search" autoComplete="off" />
                    </form>
                </div>
                <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                    <li>
                    <NavLink to="/" className={ ({isActive}) => isActive ? activeClass : inActiveClass } end>Home</NavLink>
                    </li>
                    <li>
                    <NavLink to="/movies/popular" className={ ({isActive}) => isActive ? activeClass : inActiveClass }>Popular</NavLink>
                    </li> 
                    <li>
                    <NavLink to="/movies/top" className={ ({isActive}) => isActive ? activeClass : inActiveClass }>Top Rated</NavLink>
                    </li>
                    <li>
                    <NavLink to="/movies/upcoming" className={ ({isActive}) => isActive ? activeClass : inActiveClass } >Upcoming</NavLink>
                    </li>
                </ul>
            </div>



        </div>
        </nav>
    </header>
  )
}
