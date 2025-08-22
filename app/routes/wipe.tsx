import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

const WipeApp = () => {
    const { auth, isLoading, error, clearError, fs, ai, kv } = usePuterStore();
    const navigate = useNavigate();
    const [files, setFiles] = useState<FSItem[]>([]);

    const loadFiles = async () => {
        const files = (await fs.readDir("./")) as FSItem[];
        setFiles(files);
    };

    useEffect(() => {
        loadFiles();
    }, []);

    useEffect(() => {
        if (!isLoading && !auth.isAuthenticated) {
            navigate("/auth?next=/wipe");
        }
    }, [isLoading]);

    const handleDelete = async () => {
        files.forEach(async (file) => {
            await fs.delete(file.path);
        });
        await kv.flush();
        loadFiles();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-screen items-center justify-center text-red-500 font-semibold">
                Error: {error}
            </div>
        );
    }

    return (
        <div className="h-auto flex items-center justify-center bg-gray-100 p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 space-y-6">
                <h1 className="text-lg font-bold text-gray-800">
                    Authenticated as <span className="text-purple-400">{auth.user?.username}</span>
                </h1>
                <button
                    onClick={() => navigate("/")}
                    className="primary-button w-fit shadow-md transition duration-200"
                >
                    Go Home
                </button>

                <div>
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">
                        Existing Files
                    </h2>
                    {files.length === 0 ? (
                        <p className="text-gray-500 italic">No files available</p>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {files.map((file) => (
                                <div
                                    key={file.id}
                                    className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg border border-gray-200"
                                >
                                    <p className="text-gray-800">{file.name}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="pt-4">
                    <button
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-200"
                        onClick={handleDelete}
                    >
                        Wipe App Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WipeApp;
