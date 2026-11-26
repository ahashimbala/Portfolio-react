const projects = [
    {
        title: "Farm App",
        technologies: ["React", "Node"],
    },
    {
        title: "Portfolio",
        technologies: ["React"],
    },
    {
        title: "Calculator",
        technologies: ["Python"],
    },
]

const filterProjects = (projects, search, technology) => {
    return projects.filter((project) => {
        const matchesSearch = project.title.toLowerCase().includes(search.trim().toLowerCase())
        const matchesTechnology = technology === "All" || project.technologies.includes(technology)
        return matchesSearch && matchesTechnology;
    })
};

console.log(filterProjects(projects, "  FARM  ", "All"));