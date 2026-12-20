<script>
function toggleMenu() {
    document.getElementById("navList").classList.toggle("show")
}


// GET ALL FILTERS
const searchInput = document.getElementById("search");

const gradeFilter = document.getElementById("grade");
const statusFilter = document.getElementById("status");
const countryFilter = document.getElementById("country");
const typeFilter = document.getElementById("type");
const interestFilter = document.getElementById("interest");
const formatFilter = document.getElementById("format");

// GET ORGANIZATION CARDS
const cards = document.querySelectorAll(".organization-card");

// GET ORGANIZATION COUNT
const organizationCount = document.getElementById("organizationCount");


// FILTER FUNCTION
function filterOrganizations() {

    // Get selected filter values
    const searchValue = searchInput.value.toLowerCase();

    const selectedGrade = gradeFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedCountry = countryFilter.value;
    const selectedType = typeFilter.value;
    const selectedInterest = interestFilter.value;
    const selectedFormat = formatFilter.value;

    let count = 0;

    // Check each organization card
    cards.forEach(function(card) {

        // Get card information
        const cardText = card.textContent.toLowerCase();

        const grade = card.dataset.grade;
        const status = card.dataset.status;
        const country = card.dataset.country;
        const type = card.dataset.type;
        const interest = card.dataset.interest;
        const format = card.dataset.format;

        // Check if card matches all filters
        const matchesSearch = cardText.includes(searchValue);

        const matchesGrade =
            selectedGrade === "All" || grade === selectedGrade;

        const matchesStatus =
            selectedStatus === "All" || status === selectedStatus;

        const matchesCountry =
            selectedCountry === "All" || country === selectedCountry;

        const matchesType =
            selectedType === "All" || type === selectedType;

        const matchesInterest =
            selectedInterest === "All" || interest === selectedInterest;

        const matchesFormat =
            selectedFormat === "All" || format === selectedFormat;


        // Display or hide card
        if (
            matchesSearch &&
            matchesGrade &&
            matchesStatus &&
            matchesCountry &&
            matchesType &&
            matchesInterest &&
            matchesFormat
        ) {

            card.style.display = "block";
            count++;

        } else {

            card.style.display = "none";

        }

    });

    // Update organization count
    organizationCount.textContent = count;

}


// LISTEN FOR CHANGES

searchInput.addEventListener("input", filterOrganizations);

gradeFilter.addEventListener("change", filterOrganizations);
statusFilter.addEventListener("change", filterOrganizations);
countryFilter.addEventListener("change", filterOrganizations);
typeFilter.addEventListener("change", filterOrganizations);
interestFilter.addEventListener("change", filterOrganizations);
formatFilter.addEventListener("change", filterOrganizations);


// RUN WHEN PAGE LOADS
filterOrganizations();

</script>