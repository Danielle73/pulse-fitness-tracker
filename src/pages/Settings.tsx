import { useState } from "react";

type SettingsProps = {
  userName: string;
  onSaveName: (name: string) => void;
};

function Settings({ userName, onSaveName }: SettingsProps) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedMessage, setSavedMessage] = useState("");

  function handleSaveName() {
    const trimmedName = nameInput.trim();
    setSavedMessage("");

    if (!trimmedName) {
      setSavedMessage("Name cannot be empty.");
      return;
    }

    onSaveName(trimmedName);
    setSavedMessage("Name saved successfully!");
  }

  return (
    <section className="card panel settings-panel">
      <h2>Settings</h2>
      <p className="settings-description">
        Manage your application preferences here.
      </p>

      <div className="settings-form">
        <label htmlFor="userName">Your name</label>
        <input
          id="userName"
          type="text"
          value={nameInput}
          onChange={(event) => setNameInput(event.target.value)}
          placeholder="Enter your name"
        />
        <button
          className="primary-button"
          type="button"
          onClick={handleSaveName}
        >
          Save
        </button>
        <p
          className={`settings-status${savedMessage === "Name cannot be empty." ? " error" : ""}`}
          role="status"
        >
          {savedMessage}
        </p>
      </div>
    </section>
  );
}

export default Settings;
