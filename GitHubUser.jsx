import { useCallback, useEffect, useState } from "react";

const GitHubUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState("octocat");
  const newURL = `https://api.github.com/users/${username.trim()}`;

  // Fetch data only; callers decide how and when to update component state.
  const fetchUser = useCallback(async (signal) => {
    if (!username.trim()) throw new Error("Enter a GitHub username.");
    const response = await fetch(newURL, signal ? { signal } : undefined);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}.`);
    return response.json();
  }, [newURL, username]);

  useEffect(() => {
    const controller = new AbortController();
    fetchUser(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setUser(data);
        setError(null);
        setLoading(false);
      })
      .catch((requestError) => {
        if (requestError.name === "AbortError" || controller.signal.aborted) return;
        setUser(null);
        setError(requestError.message || "Unable to load this GitHub user.");
        setLoading(false);
      });
    return () => controller.abort();
  }, [fetchUser]);

  const handleUsernameChange = (event) => {
    const nextUsername = event.target.value;
    setUsername(nextUsername);
    setLoading(Boolean(nextUsername.trim()));
    setError(nextUsername.trim() ? null : "Enter a GitHub username.");
    if (!nextUsername.trim()) setUser(null);
  };

  const handleSearch = () => {
    if (!username.trim()) {
      setError("Enter a GitHub username.");
      setUser(null);
      return;
    }
    setLoading(true);
    setError(null);
    fetchUser()
      .then((data) => { setUser(data); setError(null); })
      .catch((requestError) => {
        setUser(null);
        setError(requestError.message || "Unable to load this GitHub user.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <h1>GitHub User Search</h1>
      <label htmlFor="username">Enter a username:</label>
      <input id="username" value={username} onChange={handleUsernameChange} type="text" />
      <button onClick={handleSearch}>Get a user's info</button>
      {loading && <p role="status">Loading user...</p>}
      {error !== null && <p role="alert">The error is {error}</p>}
      {user !== null && (
        <div>
          <p>Username: {user.login}</p>
          <p>Name: {user.name || "Not provided"}</p>
          <img src={user.avatar_url} alt={`${user.login}'s GitHub avatar`} />
        </div>
      )}
    </div>
  );
};

export default GitHubUser;
