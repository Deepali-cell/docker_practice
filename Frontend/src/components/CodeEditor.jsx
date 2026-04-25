import Editor from "@monaco-editor/react";
import { useRef, useMemo, useEffect } from "react";
import { MonacoBinding } from "y-monaco";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";

const CodeEditor = ({ userName, setUsers }) => {
  const editorRef = useRef(null);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;

    new MonacoBinding(
      yText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
    );
  };

  useEffect(() => {
    if (!userName) return;

    console.log("Provider create ho raha hai");

    //  provider create
    const provider = new SocketIOProvider("/", "monaco", ydoc, {
      autoConnect: true,
    });
    //  current user set
    provider.awareness.setLocalStateField("user", {
      name: userName,
    });

    //  users update function
    const updateUsers = () => {
      const states = Array.from(provider.awareness.getStates().values());

      const userList = states.map((s) => s.user).filter(Boolean);

      setUsers(userList);
    };

    //  browser close / refresh handle
    function handleBeforeUnload() {
      provider.awareness.setLocalStateField("user", null);
    }
    //  listeners
    provider.awareness.on("change", updateUsers);
    window.addEventListener("beforeunload", handleBeforeUnload);
    //  initial users
    updateUsers();
    //  cleanup
    return () => {
      console.log("Cleanup ho raha hai");
      // disconnect
      provider.disconnect();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [userName]);
  return (
    <div className="h-full bg-neutral-900 rounded-xl overflow-hidden flex flex-col shadow-2xl">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-800 border-b border-neutral-700">
        {/* Left*/}
        <div className="flex gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
          <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        {/* Right */}
        <div className="flex gap-2">
          <button className="bg-green-500 px-3 py-1 rounded text-white">
            Run
          </button>
          <button className="bg-gray-600 px-3 py-1 rounded text-white">
            Reset
          </button>
        </div>
      </div>
      {/* Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue={`// Start Coding....`}
          theme="vs-dark"
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            smoothScrolling: true,
            cursorSmoothCaretAnimation: "on",
            padding: { top: 12 },
            wordWrap: "on",
          }}
          onMount={handleEditorDidMount}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
