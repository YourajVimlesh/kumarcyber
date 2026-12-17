
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

// Automatically update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// WhatsApp contact
// Replace this number with your real WhatsApp number.
// Use country code 91 and digits only.
const whatsappNumber = "91XXXXXXXXXX";

const whatsappMessage =
  "नमस्ते Digital Point! मुझे आपकी सेवाओं की जानकारी चाहिए।";

const whatsappLink = document.getElementById("whatsappLink");

whatsappLink.href =
  "https://wa.me/" + whatsappNumber +
  "?text=" + encodeURIComponent(whatsappMessage);

// Gallery images: Replace these sample images with your own photos.
const galleries = [
  {
    id: "weddingGallery",
    images: [
      "wedding1.png",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900",
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900"
    ]
  },
  {
    id: "jaimalaGallery",
    images: [
      "jaimala1.png",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900"
    ]
  },
  {
    id: "birthdayGallery",
    images: [
      "birthday.png",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
    ]
  },
  {
    id: "albumGallery",
    images: [
      "premium_album1.png",
      "premium_album2.png",
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900"
    ]
  }
];

// Change each gallery image every 4 seconds
galleries.forEach(gallery => {
  let currentIndex = 0;
  const imageElement = document.getElementById(gallery.id);

  setInterval(() => {
    imageElement.style.opacity = "0";

    setTimeout(() => {
      currentIndex = (currentIndex + 1) % gallery.images.length;
      imageElement.src = gallery.images[currentIndex];
      imageElement.style.opacity = "1";
    }, 400);

  }, 4000);
});
