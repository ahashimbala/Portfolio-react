import { useState, useEffect } from "react";


const GitHubUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [username, setUsername] = useState("octocat");
    const newURL = `https://api.github.com/users/${username}`
    useEffect(()=> {
        const controller = new AbortController();
        getUser(controller.signal)
        return ()=>{
            controller.abort()
        }

    },[])

    async function getUser(signal) {
        if (username.trim() === ""){
                return;
            }
        try {
            setLoading(true);
            setUser(null)
            setError(null);
            const response = await fetch(newURL, {signal: signal});
             if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            const data = await response.json();
            setUser(data);  
        } catch (error) {
             if (error.name === "AbortError") {
                return;
            }
            setError(error.message);
            console.log(error);
        } finally {
            setLoading(false);
        }

    }
  return (
    <div>
      <h1>GitHub User Search</h1>
      <label htmlFor="username">Enter a username:</label>
      <input id="username" value={username} onChange={(event) => {
        setUsername(event.target.value)
      }} type="text" />
      <button onClick={getUser}>Get a user's info</button>
      {loading && <p>Loading user...</p>}
      {error !== null && <p>The error is {error}</p>}
      {user !== null && (
        <div>
            <p>Username: {user.login}</p>
            <p>Name: {user.name}</p>
            <img src={user.avatar_url} alt="GitHub Avatar" />
        </div>
      )}
    </div>
  )
}

export default GitHubUser
