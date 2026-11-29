type SettingsProps = {
  userName: string;
  setUserName: (name: string) => void;
};

function Settings({ userName, onSaveName }: SettingsProps) {
  return (
    <section className="card panel">
      <h2>Settings</h2>
      <p>Manage your application preferences here.</p>

      <div>
        <label htmlFor="userName">Your name</label>
        <input
          id="userName"
          type="text"
          defaultValue={userName}
          placeholder="Enter your name"
        />
        <button type="button">Save</button>
      </div>
    </section>
  );
}

export default Settings;