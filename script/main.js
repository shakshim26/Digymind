const links = document.querySelectorAll(".nav-item ul li a");
const currentUrl = window.location.href;
links.forEach((link) => {
  if (link.href === currentUrl) {
    link.classList.add("active");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    const suffix = counter.getAttribute("data-suffix") || "";
    let count = 0;

    const updateCount = () => {
      const increment = target / 200;

      if (count < target) {
        count += increment;
        counter.textContent = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = target + suffix;
      }
    };

    updateCount();
  });
});

const testimonials = [
  {
    quote: `"Working with Digimynd has been a game-changer!
We were struggling with low sales and poor ratings on Swiggy and Zomato due to an unoptimized menu. After Digimynd stepped in with their digital strategy, our online visibility improved, sales went up, and we even started seeing more walk-ins. Highly recommended!"`,
    name: "Mr. Hitesh Shetty",
    designation: "Satisfied Customer",
    rating: 5,
    src: "/assets/images/clients/hiteesh.jpeg",
  },
  {
    quote: `"Excellent results with Digimynd!
As a financial services provider, we struggled with building trust and generating leads online. Digimynd’s strategic approach helped us reach the right audience, boost engagement, and consistently get quality inquiries. Professional, proactive, and effective!"`,
    name: "Mr. Abhishek  Singh",
    designation: "Satisfied Customer",
    rating: 5,
    src: "/assets/images/clients/abhishek.jpeg",
  },
  {
    quote: `"Digimynd truly delivers results!
We were facing challenges generating quality leads, but ever since we teamed up with Digimynd, the difference has been clear. Their targeted strategies brought in consistent leads and real conversations with potential buyers. A great partner for real estate growth!"`,
    name: "Mr. Rameshwar Pal",
    designation: "Satisfied Customer",
    rating: 5,
    src: "/assets/images/clients/ramesh.jpeg",
  },
];

let activeIndex = 0;
const imageContainer = document.getElementById("image-container");
const nameElement = document.getElementById("name");
const designationElement = document.getElementById("designation");
const quoteElement = document.getElementById("quote");
const ratingElement = document.getElementById("rating-stars");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

function updateTestimonial(direction) {
  activeIndex =
    (activeIndex + direction + testimonials.length) % testimonials.length;

  testimonials.forEach((testimonial, index) => {
    let img = imageContainer.querySelector(`[data-index="${index}"]`);
    if (!img) {
      img = document.createElement("img");
      img.src = testimonial.src;
      img.alt = testimonial.name;
      img.classList.add("testimonial-image");
      img.dataset.index = index;
      imageContainer.appendChild(img);
    }

    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);
    const zIndex = testimonials.length - absOffset;
    const opacity = index === activeIndex ? 1 : 0.7;
    const scale = 1 - absOffset * 0.15;
    const translateY = offset === -1 ? "-20%" : offset === 1 ? "20%" : "0%";
    const rotateY = offset === -1 ? "15deg" : offset === 1 ? "-15deg" : "0deg";

    img.style.zIndex = zIndex;
    img.style.opacity = opacity;
    img.style.transform = `translateY(${translateY}) scale(${scale}) rotateY(${rotateY})`;
  });

  const testimonial = testimonials[activeIndex];
  nameElement.textContent = testimonial.name;
  designationElement.textContent = testimonial.designation;

  // ⭐ Render star rating
  ratingElement.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const star = document.createElement("span");
    star.innerHTML = i < testimonial.rating ? "★" : "☆";
    star.classList.add("star");
    ratingElement.appendChild(star);
  }

  quoteElement.innerHTML = testimonial.quote
    .split(" ")
    .map((word) => `<span class="word">${word}</span>`)
    .join(" ");

  animateWords();
}

function animateWords() {
  const words = quoteElement.querySelectorAll(".word");
  words.forEach((word, index) => {
    word.style.opacity = "0";
    word.style.transform = "translateY(10px)";
    word.style.filter = "blur(10px)";
    setTimeout(() => {
      word.style.transition =
        "opacity 0.2s ease-in-out, transform 0.2s ease-in-out, filter 0.2s ease-in-out";
      word.style.opacity = "1";
      word.style.transform = "translateY(0)";
      word.style.filter = "blur(0)";
    }, index * 20);
  });
}

function handleNext() {
  updateTestimonial(1);
}

function handlePrev() {
  updateTestimonial(-1);
}

prevButton.addEventListener("click", handlePrev);
nextButton.addEventListener("click", handleNext);

// Initial setup
updateTestimonial(0);

// Autoplay functionality
const autoplayInterval = setInterval(handleNext, 5000);

// Stop autoplay on user interaction
[prevButton, nextButton].forEach((button) => {
  button.addEventListener("click", () => {
    clearInterval(autoplayInterval);
  });
});

// year
document.getElementById("year").textContent = new Date().getFullYear();

//navbar
const links1 = document.querySelectorAll(".nav-item a");

links1.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Remove 'active' class from all links
    links1.forEach((l) => l.classList.remove("active"));

    // Add 'active' class to the clicked link
    this.classList.add("active");

    // Scroll to the target section
    const targetId = this.getAttribute("href").substring(1); // remove #
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});
