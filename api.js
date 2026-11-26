
async function getUser() {
    try {
        const response = await fetch("https://api.github.com/users/octocat");
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }
        const data = await response.json();
        console.log(data);
    }
    catch(error) {
        console.log(error)
    }
}

getUser()