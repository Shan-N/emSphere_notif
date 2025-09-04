import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");

  const showNotification = () => {
    if (Notification.permission === "granted") {
      new Notification("Greeting", {
        body: `Hello ${name}! 👋`,
        icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
      });
    } else if (Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          showNotification();
        }
      });
    } else {
      alert("Notifications are blocked. Please enable them in browser settings.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() !== "") {
      showNotification();
      setName("");
    }
  };

  return (
    <div className="flex flex-col items-center mt-32 font-sans">
      <h2 className="text-2xl font-semibold mb-6">Windows Notification Example</h2>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Say Hello
        </button>
      </form>
    </div>
  );
}

export default App;
