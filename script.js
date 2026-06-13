function toggleSidebar(){
    const sidebar = document.getElementsByClassName("sidenav");
    sidebar.classList.toggle("collapsed");

    if (sidebar.classList.contains("collapsed")){
        sidebar.style.width = "75px";
    } else {
        sidebar.style.width = "285px";
    }
}

