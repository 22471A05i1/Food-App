<script>
document.addEventListener("DOMContentLoaded", () => {
    // 🍽 Show/Hide Menus with Smooth Scroll
    function scrollToSection(id) {
        const section = document.getElementById(id);
        if (section) {
            window.scrollTo({
                top: section.offsetTop,
                behavior: "smooth"
            });
        }
    }

    window.showBiryaniMenu = function () {
        document.getElementById("biryani-menu").style.display = "block";
        document.getElementById("vegmeals-menu").style.display = "none";
        document.getElementById("burger-menu").style.display = "none";
        scrollToSection("biryani-menu");
    };

    window.showVegMealsMenu = function () {
        document.getElementById("vegmeals-menu").style.display = "block";
        document.getElementById("biryani-menu").style.display = "none";
        document.getElementById("burger-menu").style.display = "none";
        scrollToSection("vegmeals-menu");
    };

    window.showBurgerMenu = function () {
        document.getElementById("burger-menu").style.display = "block";
        document.getElementById("biryani-menu").style.display = "none";
        document.getElementById("vegmeals-menu").style.display = "none";
        scrollToSection("burger-menu");
    };
});

<script>
function searchFood() {
    const query = document.getElementById('searchInput').value.trim();
    if (query !== "") {
        const encodedQuery = encodeURIComponent(query + " food");
        window.location.href = `https://www.google.co.in/=${encodedQuery}`;
    } else {
        alert("Please enter a food item to search.");
    }
}
</script>

</script>
