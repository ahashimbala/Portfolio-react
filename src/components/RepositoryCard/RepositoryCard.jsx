const RepositoryCard = ({ repo, variant }) => {
  if (variant === "home") {
    return (
      <article className="border rounded-xl p-4 bg-white dark:bg-beige-900 min-w-0">
        <div className="flex justify-between gap-2">
          <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-medium hover:text-amber-700 break-all">{repo.name} ↗</a>
          <span className="text-xs text-zinc-500 dark:text-stone-400 shrink-0">★ {repo.stargazers_count}</span>
        </div>
        <p className="text-xs text-zinc-500 dark:text-stone-400 mt-2">{repo.description || 'No description provided.'}</p>
        <p className="text-xs font-mono text-amber-800 dark:text-amber-500 mt-3">{repo.language || 'Language not specified'}</p>
      </article>
    );
  }

  return (
    <article className="repo-card">
      <h3><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a></h3>
      <p>{repo.description || "No description provided."}</p>
      <div className="repo-meta">
        <span>{repo.language || "Language not specified"}</span>
        <span>★ {repo.stargazers_count}</span>
      </div>
    </article>
  );
};

export default RepositoryCard;
