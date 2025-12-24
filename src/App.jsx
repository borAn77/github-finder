import { useState } from "react";



function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [repos, setRepos] = useState([]);


  async function handleSearch () {
    if (username.trim() === "") {
      setStatus("error");
      setError("Type a username");
      setProfile(null);
      return;
    }
    setStatus("loading");
    setError("");
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      setStatus("error");
      setError("User not found");
      setProfile(null);
      return;
    }
    const data = await response.json();
    setProfile(data);
    setStatus("success");

    const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=6&sort=updated`)
    const reposData = await reposResponse.json();
    setRepos(reposData);  
  }

  return (
    <div className="app">
      <h1>GitHub Finder</h1>
      <input 
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        />
      <button onClick={handleSearch}>Search</button>
      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p>{error}</p>}
      {status === "success" && (
        <div className="ProfileCard">
          <img src={profile.avatar_url} alt="avatar" width="120" />
          <h2>{profile.name || profile.login}</h2>
          {profile.bio && <p>{profile.bio}</p>}
          <p>
            Followers: {profile.followers} | 
            Following: {profile.following} | 
            Repos: {profile.public_repos}
          </p>
          <a href={profile.html_url} target="_blank">
            View GitHub Profile
          </a>
          <h3>Recent Repos</h3>
          <ul className="repoList">
            {repos.map((repo) => (
              <li className="repoItem" key={repo.id}>
                <a href={repo.html_url} target="_blank">
                  {repo.name}
                </a>
                <p>⭐ {repo.stargazers_count}</p>
                {repo.language && <p>Language: {repo.language}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
