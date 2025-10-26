let sidebar_toggle = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");





toggle_sidebar.addEventListener("click", () => {
    let sidebarRight = window.getComputedStyle(sidebar).right;
    if (window.innerWidth > 767) {
        if (sidebarRight === "0px") {
            sidebar.style.right = "-250px";

            content.style.marginRight = "0";
        } else {
            sidebar.style.right = "0px";
            content.style.marginRight = "250px";
        }
    } else {
        if (sidebarRight === "0px") {
            sidebar.style.right = "-250px";
        } else {
            sidebar.style.right = "0";
        }
    }
}
);

let messageserea = document.getElementById("messages-area");
let messagescontainer = document.getElementById("messages-container");
messagescontainer.addEventListener("click", function () {
    messageserea.style.display = messageserea.style.display === "block" ? "none" : "block";
});


// new DataTable('#example');
new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'
        }, {
            extend: 'print',
            text: 'طباعة'
        }, {
            extend: 'pdf',
            text: 'ملف'
        }
    ],
    layout: {
        topStart: 'buttons'
    }
});



