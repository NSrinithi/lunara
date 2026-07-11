const heart = document.querySelectorAll(".heart");

heart.forEach(h => {
    const heartImg = h.querySelector(".heart-img");
    h.addEventListener("click", function () {
        if (heartImg.src.includes("heart.png")) {
            heartImg.src = "./images/heart (1).png";
        }
        else {
            heartImg.src = "./images/heart.png";
        }
    })
})

const count = document.getElementById("count");
let count_value = 1;
const addbtn = document.querySelectorAll(".add-btn");
addbtn.forEach(a => {
    a.addEventListener("click", function () {
        count.textContent = count_value++;
    })
})

const links = document.querySelectorAll(".nav-links");
links.forEach(l => {
    if (l.href === window.location.href) {
        l.classList.add(
            "underline",
            "underline-offset-8"
        )
    }
})
const product_card = document.querySelectorAll(".product-card");
var search = document.getElementById("search");

// search
if (search) {
    search.addEventListener("keyup", function () {
        product_card.forEach(p => {
            console.log(p);
            const product_name = p.querySelector(".product_name").textContent.toLowerCase();
            if (product_name.includes(search.value.toLowerCase())) {
                p.style.display = "block";
            }
            else {
                p.style.display = "none";
            }
        })
    });
}

const menu_bar=document.getElementById("menuBar");
const menuBar_nav=document.getElementById("menuBar_nav");
menu_bar.addEventListener("click",function(){
    menuBar_nav.classList.toggle("hidden");
})


var contact = document.getElementById("contactbtn");
if (contact) {
    contact.addEventListener("click", function () {
        let validate = true;
        var name = document.getElementById("name");
        var email = document.getElementById("email");
        var phone = document.getElementById("phone");
        var subject = document.getElementById("subject");
        var name_error = document.getElementById("Error_name");
        var emailerror = document.getElementById("Error_email");
        var phone_error = document.getElementById("Error_phone");
        var subject_error = document.getElementById("Error_subject");

        var name_regex = /^[a-zA-Z]+$/;
        if (!name_regex.test(name.value.trim())) {
            name_error.textContent = "Please enter a valid name.";
            name_error.style.color = "red";
            validate = false;
        } else {
            name_error.textContent = "";
        }

        var email_regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!email_regex.test(email.value.trim())) {
            emailerror.textContent = "Please enter a valid email address";
            emailerror.style.color = "red";
            validate = false;
        }
        else {
            emailerror.textContent = "";
        }

        var phone_regex = /^[0-9]{10}$/;
        if (!phone_regex.test(phone.value.trim())) {
            phone_error.textContent = "Please enter 10 digits number.";
            phone_error.style.color = "red";
            validate = false;
        }
        else {
            phone_error.textContent = "";
        }

        var subject_regex = /^[a-zA-Z0-9]+$/;
        if (!subject_regex.test(subject.value.trim())) {
            subject_error.textContent = "Please enter a subject.";
            subject_error.style.color = "red";
            validate = false;
        }
        else {
            subject_error.textContent = "";
        }



        if (validate) {
            alert("Message Sent Successfully!");
            name.value = "";
            email.value = "";
            phone.value = "";
            subject.value = "";
            document.getElementById("message").value = "";
        }
    })
}



// category
const c_filter = document.querySelectorAll(".c-filter");
c_filter.forEach(c => {
    c.addEventListener("click", function () {
        c_filter.forEach(btn => {
            btn.classList.remove("bg-amber-900", "text-white");
            btn.classList.add("bg-white", "text-amber-900");
        });

        // Add active styles to clicked button
        c.classList.remove("bg-white", "text-amber-900");
        c.classList.add("bg-amber-900", "text-white");
        const category = c.textContent.trim().toLowerCase();
        console.log(category);
        product_card.forEach(p => {
            const p_category = p.querySelector(".category");
            console.log(p_category);
            if (category === "all") {
                p.style.display = "block";
            }
            else if (p_category.textContent.toLowerCase().includes(category)) {
                console.log("yesss");
                p.style.display = "block";
            }
            else {
                p.style.display = "none";
            }
        })
    })
})


// filter
const select = document.getElementById("select");
const container = document.getElementById("products");
console.log(select);
if (select && container) {
    select.addEventListener("change", function () {
        if (select.value === "1") {
            const products = Array.from(product_card);
            products.sort((a, b) => {
                const priceA = Number(a.querySelector(".product_price").textContent);
                const priceB = Number(b.querySelector(".product_price").textContent);
                return priceB - priceA;
            })
            products.forEach(p => {
                container.appendChild(p);
            })
        } else if (select.value === "2") {
            const products = Array.from(product_card);
            products.sort((a, b) => {
                const priceA = Number(a.querySelector(".product_price").textContent);
                const priceB = Number(b.querySelector(".product_price").textContent);
                return priceA - priceB;
            })
            products.forEach(p => {
                container.appendChild(p);
            })
        } else if (select.value === "3") {
            const products = Array.from(product_card);
            products.sort((a, b) => {
                const nameA = a.querySelector(".product_name").textContent.trim();
                console.log(nameA);
                const nameB = b.querySelector(".product_name").textContent.trim();
                return nameA.localeCompare(nameB);
            })
            products.forEach(p => {
                container.appendChild(p);
            })
        } else {
            const products = Array.from(product_card);
            products.sort((a, b) => {
                const nameA = a.querySelector(".product_name").textContent.trim();
                console.log(nameA);
                const nameB = b.querySelector(".product_name").textContent.trim();
                return nameB.localeCompare(nameA);
            })
            products.forEach(p => {
                container.appendChild(p);
            })
        }

    })
}









console.log(c_filter);
console.log(product_card);