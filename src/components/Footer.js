import { Link } from "react-router-dom"

export const Footer = () => {
  return (

<footer className="bg-neutral-primary-soft dark:bg-gray-900 rounded-base shadow-xs border border-default m-4 dark:text-white">
    <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
      <span className="text-sm text-body sm:text-center">© 2030 <Link to="/" className="hover:underline">Cinemate™</Link>. All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
        <li>
            <a href="#" target="_blank" rel="noreferrer" className="mr-4 hover:underline md:mr-6">Instagram</a>
        </li>
        <li>
            <a href="#" target="_blank" rel="noreferrer" className="mr-4 hover:underline md:mr-6">Linkedin</a>
        </li>
        <li>
            <a href="#" target="_blank" rel="noreferrer" className="mr-4 hover:underline md:mr-6">Youtube</a>
        </li>
        <li>
            <a href="#" target="_blank" rel="noreferrer" className="hover:underline">Contact</a>
        </li>
    </ul>
    </div>
</footer>
  )
}
