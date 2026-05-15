const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

async function loadProject() {
    const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("id", projectId)
        .single();

    document.getElementById("name").value = data.name;
    document.getElementById("location").value = data.location;
    document.getElementById("status").value = data.status;
    document.getElementById("deadline").value = data.deadline;
}

loadProject();

document.getElementById("editForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    await supabase
        .from("project")
        .update({
            name: name.value,
            location: location.value,
            status: status.value,
            deadline: deadline.value
        })
        .eq("id", projectId);

    alert("Project updated successfully!");
    window.location.href = "dashboard.html";
});
