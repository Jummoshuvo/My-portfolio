$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling (only for same-page anchors; allow cross-page links like ../#work to navigate)
    $('a[href*="#"]').on('click', function (e) {
        var href = $(this).attr('href');
        if (!href || href === '#') return;
        var linkPath = this.pathname.replace(/\/index\.html$/i, '') || '/';
        var currentPath = window.location.pathname.replace(/\/index\.html$/i, '') || '/';
        if (linkPath !== currentPath) return;
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // <!-- Contact form submission using FormSubmit -->
    $("#contact-form").submit(function (event) {
        event.preventDefault();
        
        // Get form values
        const formData = {
            name: $('input[name="name"]').val(),
            email: $('input[name="email"]').val(),
            phone: $('input[name="phone"]').val() || 'Not provided',
            message: $('textarea[name="message"]').val()
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in all required fields (Name, Email, and Message).");
            return;
        }
        
        // Show loading state
        const submitButton = $(this).find('button[type="submit"]');
        const originalText = submitButton.html();
        submitButton.prop('disabled', true).html('Sending... <i class="fa fa-spinner fa-spin"></i>');
        
        // Submit to FormSubmit using fetch
        const formDataToSend = new FormData();
        formDataToSend.append('name', formData.name);
        formDataToSend.append('email', formData.email);
        formDataToSend.append('phone', formData.phone);
        formDataToSend.append('message', formData.message);
        formDataToSend.append('_subject', `New Contact Form Submission from ${formData.name}`);
        formDataToSend.append('_captcha', 'false');
        formDataToSend.append('_template', 'box');
        formDataToSend.append('_autoresponse', `Thank you ${formData.name} for contacting me! I'll get back to you soon.`);
        
        fetch('https://formsubmit.co/ajax/ronishuvochakma@gmail.com', {
            method: 'POST',
            body: formDataToSend,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // FormSubmit returns success as boolean or string
            if (data.success === true || data.success === 'true' || data.message) {
                // Show success message
                alert("Submitted Successfully!\n\nYour message has been sent to ronishuvochakma@gmail.com\n\nI'll get back to you soon!");
                // Reset form
                document.getElementById("contact-form").reset();
            } else {
                throw new Error('Submission failed: ' + JSON.stringify(data));
            }
        })
        .catch(error => {
            console.error('FormSubmit Error:', error);
            // Fallback: Try alternative method
            alert("There was an issue with the form submission. Trying alternative method...");
            
            // Use mailto as backup
            const subject = encodeURIComponent(`Portfolio Contact: Message from ${formData.name}`);
            const emailBody = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n` +
                `Phone: ${formData.phone}\n\n` +
                `Message:\n${formData.message}`
            );
            window.location.href = `mailto:ronishuvochakma@gmail.com?subject=${subject}&body=${emailBody}`;
            alert("Please send the email from your email client to complete the submission.");
            document.getElementById("contact-form").reset();
        })
        .finally(() => {
            submitButton.prop('disabled', false).html(originalText);
        });
    });
    // <!-- Contact form submission -->

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Shuvo's Portfolio";
            $("#favicon").attr("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/favhand.png");
        }
    });


// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["Backend development", "AI development", "full stack development"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->

async function fetchData(type = "skills") {
    let response;
    if (type === "skills") {
        response = await fetch("skills.json");
    } else {
        var isProjectsPage = window.location.pathname.indexOf("projects") !== -1;
        var projectsUrl = isProjectsPage ? "./projects.json" : "./projects/projects.json";
        response = await fetch(projectsUrl);
    }
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    let skillHTML = "";
    skills.forEach(skill => {
        skillHTML += `
        <div class="bar">
              <div class="info">
                <img src=${skill.icon} alt="skill" />
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    if (!projectsContainer) return;
    var isProjectsPage = window.location.pathname.indexOf("projects") !== -1;
    var assetBase = isProjectsPage ? "../" : "./";
    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="${assetBase}assets/images/projects/${project.image}" alt="project" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            <a href="${project.links.view}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
            <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    if (isProjectsPage && typeof $ !== "undefined" && $.fn.isotope) {
        $(".box-container").isotope({ itemSelector: ".box", layoutMode: "fitRows" });
        $(".button-group .btn").on("click", function () {
            $(".button-group .btn").removeClass("is-checked");
            $(this).addClass("is-checked");
            var filter = $(this).attr("data-filter");
            $(".box-container").isotope({ filter: filter });
        });
    }

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

}

fetchData().then(data => {
    showSkills(data);
});

fetchData("projects").then(data => {
    showProjects(data);
});

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });