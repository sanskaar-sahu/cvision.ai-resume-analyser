import { Link } from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">CVision</p>
            </Link>
            <div className="flex gap-4">
                <Link to="/upload" className="primary-button w-fit">
                    Upload Resume
                </Link>
                <Link
                    to="/wipe"
                    className="bg-gradient-to-r from-red-400 to-red-600 text-white rounded-full px-4 py-2 cursor-pointer w-fit"
                >
                    Wipe Data
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
