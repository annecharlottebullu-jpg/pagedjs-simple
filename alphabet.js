console.log("Hello from alphabet.js");

// - Detecter click sur liens de sidebar
// - Observer section de contenus dans la page
// - selon les events, changer la font de l'alphabet dans sidebar
// - changer une sélection aléatoire des lettres (pas toutes d'un coup)


const sidebarToc = document.getElementById("sidebar-toc");

const links = sidebarToc.querySelectorAll("a");

links.forEach((link)=>(
    link.addEventListener("click", (event)=>{
        return console.log("click on ", event.target)
    })
))

function onSectionIntersect(section){
    console.log("Do something", section)
}


const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        console.log("Intersection entry: ", entry)
        if(entry.isIntersecting){
            const id = entry.target.id;
            console.log("Intersection with ", id)
            onSectionIntersect(entry.target)
            const link = sidebarToc.querySelector(`a[href="#${id}"]`);
            if(link){
                console.log("Found link: ", link)
                // remove active class from all links
                links.forEach((link)=>link.classList.remove("active"))
                // add active class to the current link
                link.classList.add("active")
            }
        }
    })

})

document.querySelectorAll("section").forEach((section)=>(
    observer.observe(section)
))