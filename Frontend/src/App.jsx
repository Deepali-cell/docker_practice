import { useState } from "react";
import SideBar from "./components/SideBar";
import CodeEditor from "./components/CodeEditor";

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [users, setUsers] = useState();
  const [userName, setUserName] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || "";
  });
  const handleJoin = (e) => {
    e.preventDefault();
    setUserName(e.target.username.value);
    window.history.pushState({}, "", "?username=" + e.target.username.value);
  };
  if (!userName) {
    return (
      <main className="h-screen flex items-center justify-center ">
        <form
          onSubmit={handleJoin}
          className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-[90%] max-w-md flex flex-col gap-5 border border-gray-800"
        >
          {/* Title */}
          <h1 className="text-white text-2xl font-semibold text-center">
            Join Collaborative Editor
          </h1>

          {/* Input */}
          <input
            type="text"
            name="username"
            placeholder="Enter your name..."
            className="px-4 py-2 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
          />

          {/* Button */}
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 transition text-white py-2 rounded-lg font-medium"
          >
            Join Editor
          </button>
        </form>
      </main>
    );
  }
  return (
    <div className="h-screen bg-gray-950 p-3 box-border">
      {/* Mobile Top Bar */}
      <div className="lg:hidden mb-2 flex justify-between items-center">
        <button onClick={() => setIsOpen(true)} className="text-white text-2xl">
          ☰
        </button>
        <h1 className="text-white">Editor</h1>
      </div>

      <div className="h-full flex gap-3 overflow-hidden relative">
        {/* Sidebar */}
        <div
          className={`
            bg-gray-900 h-full
            w-[250px] lg:w-[300px]
            fixed lg:static
            top-0 left-0 z-50
            transform transition-transform duration-300
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0
          `}
        >
          {/* Close button (mobile) */}
          <div className="lg:hidden flex justify-end p-2">
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-xl"
            >
              ✕
            </button>
          </div>

          <SideBar users={users} />
        </div>

        {/* Overlay (mobile only) */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black opacity-50 lg:hidden"
            onClick={() => setIsOpen(false)}
          ></div>
        )}

        {/* Editor */}
        <div className="flex-1 h-full">
          <CodeEditor userName={userName} setUsers={setUsers} />
        </div>
      </div>
    </div>
  );
};

export default App;
