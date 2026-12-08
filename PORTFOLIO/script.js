

// Move to the second page
function nextPage() {
    let currentPage = window.scrollY;

    if (currentPage < 300) {
        document.getElementById("skills").scrollIntoView({
            behavior: "smooth"
        });
    } 
    else {
        document.getElementById("creative").scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Move to the previous page
function previousPage() {
    let currentPage = window.scrollY;

    if (currentPage > 700) {
        document.getElementById("skills").scrollIntoView({
            behavior: "smooth"
        });
    } 
    else {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

function goToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

function goToResume() {
    document.getElementById("resume").scrollIntoView({
        behavior: "smooth"
    });
}

