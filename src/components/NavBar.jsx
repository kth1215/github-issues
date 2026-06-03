import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between bg-white px-2 py-2 text-2xl font-bold shadow">
            <Link to={`/`}>Github Issues</Link>
            {/* TODO: Github 페이지 수정 */}
            <a href="https://github.com/kth1215" target="_blank">
                <FaGithub size={26}></FaGithub>
            </a>
        </nav>
    );
}
