// Form Inputs
const fullNameInput = document.getElementById("fullName");
const phoneNumberInput = document.getElementById("phoneNumber");
const emailAddressInput = document.getElementById("emailAddress");
const addressInput = document.getElementById("address");
const groupInput = document.getElementById("group");
const notesInput = document.getElementById("notes");
const isFavoriteCheckbox = document.getElementById("isFavorite");
const isEmergencyCheckbox = document.getElementById("isEmergency");

// Display Containers
const rowDataContainer = document.getElementById("rowData");
const totalContactsDisplay = document.getElementById("totalContacts");
const favoritesCountDisplay = document.getElementById("favoritesCount");
const emergencyCountDisplay = document.getElementById("emergencyCount");
const favoritesListContainer = document.getElementById("favoritesList");
const emergencyListContainer = document.getElementById("emergencyList");
const searchInput = document.getElementById("searchInput");

// Buttons
const updateContactBtn = document.getElementById("updateContactBtn");
const saveContactBtn = document.getElementById("saveContactBtn");

// Global Variables
let allContacts = [];
let currentUpdateIndex = 0;

// loading
function loadContactsFromStorage() {
  const storedContacts = localStorage.getItem("contacts");
  if (storedContacts) {
    allContacts = JSON.parse(storedContacts);
  }
}

loadContactsFromStorage();

// Helper function to get contact data from form inputs
function getContactDataFromForm() {
  return {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isEmergency: isEmergencyCheckbox.checked,
    isFavorite: isFavoriteCheckbox.checked,
  };
}

// Helper function to save contacts to localStorage
function saveContactsToStorage() {
  localStorage.setItem("contacts", JSON.stringify(allContacts));
}

function AddContact() {
  const newContact = getContactDataFromForm();
  allContacts.push(newContact);

  clearForm();
  closeModal();
  showData();
  saveContactsToStorage();

  Swal.fire({
    title: "Good job!",
    text: "You added the contact!",
    icon: "success",
  });
}

function clearForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  notesInput.value = "";
  groupInput.value = "";
  isEmergencyCheckbox.checked = false;
  isFavoriteCheckbox.checked = false;
}

// Helper function to create sidebar contact card HTML
function createSidebarContactCard(contact, buttonClass) {
  return `
    <div class="sidebar-contact-card">
      <div class="sidebar-contact-avatar" style="background: #3b82f6">
        SG
      </div>
      <div class="sidebar-contact-info">
        <h5>${contact.fullName}</h5>
        <p>${contact.phoneNumber}</p>
      </div>
      <button class="sidebar-call-btn ${buttonClass}">
        <i class="fas fa-phone"></i>
      </button>
    </div>
  `;
}

// Helper function to create main contact card HTML
function createContactCard(contact, index) {
  const favoriteClassIcon = contact.isFavorite ? "favorite" : "";
  const emergencyClassIcon = contact.isEmergency ? "emergency" : "";
  const emergencyTag = contact.isEmergency
    ? '<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency </span>'
    : "";

  return `
    <div class="col-md-6">
      <div class="contact-card">
        <div class="contact-header">
          <div class="contact-avatar bg-primary ${favoriteClassIcon} ${emergencyClassIcon}">
            US
          </div>
          <div class="contact-info">
            <h4>${contact.fullName}</h4>
          </div>
        </div>
        <div class="contact-details">
          <div class="contact-detail phone">
            <i class="fas fa-phone"></i>
            <span>${contact.phoneNumber}</span>
          </div>
          <div class="contact-detail email">
            <i class="fas fa-envelope"></i>
            <span>${contact.emailAddress}</span>
          </div>
          <div class="contact-detail address">
            <i class="fas fa-map-marker-alt"></i>
            <span>${contact.address}</span>
          </div>
        </div>
        <div class="contact-tags">
          <span class="tag family">${contact.group}</span>
          ${emergencyTag}
        </div>
        <div class="contact-actions">
          <button class="contact-action call" title="Call">
            <i class="fas fa-phone"></i>
          </button>
          <button class="contact-action email" title="Email">
            <i class="fas fa-envelope"></i>
          </button>
          <button onclick="toggleFav(${index})" class="contact-action favorite ${
    contact.isFavorite ? "active" : ""
  }" title="Favorite">
            <i class="fas fa-star"></i>
          </button>
          <button onclick="toggleEmergency(${index})" class="contact-action emergency ${
    contact.isEmergency ? "active" : ""
  }" title="Emergency">
            <i class="fas fa-heart"></i>
          </button>
          <button class="contact-action" onclick="readyToUpdate(${index})" data-bs-toggle="modal" data-bs-target="#addContactModal" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="contact-action delete" onclick="deleteItem(${index})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Helper function to display empty state
function displayEmptyState() {
  rowDataContainer.innerHTML =
    '<div class="col-12"><div class="alert alert-info text-center" style="background: #e0f2fe; border: 1px solid #38bdf8; color: #0369a1; border-radius: 10px;">No contacts yet. Click "Add Contact" to get started!</div></div>';
  favoritesListContainer.innerHTML =
    '<p class="empty-state">No favorites yet</p>';
  emergencyListContainer.innerHTML =
    '<p class="empty-state">No emergency contacts</p>';
  emergencyCountDisplay.innerHTML = 0;
  favoritesCountDisplay.innerHTML = 0;
  totalContactsDisplay.innerHTML = 0;
}

// Helper function to update statistics displays
function updateStatistics(favoritesCount, emergencyCount) {
  totalContactsDisplay.innerHTML = allContacts.length;
  favoritesCountDisplay.innerHTML = favoritesCount;
  emergencyCountDisplay.innerHTML = emergencyCount;
}

function showData() {
  if (allContacts.length === 0) {
    displayEmptyState();
    return;
  }

  let contactCardsHTML = "";
  let favoritesHTML = "";
  let emergencyHTML = "";
  let favoritesCount = 0;
  let emergencyCount = 0;

  for (let i = 0; i < allContacts.length; i++) {
    const contact = allContacts[i];

    if (contact.isFavorite) {
      favoritesCount++;
      favoritesHTML += createSidebarContactCard(contact, "favorites-call");
    }

    if (contact.isEmergency) {
      emergencyCount++;
      emergencyHTML += createSidebarContactCard(contact, "emergency-call");
    }

    contactCardsHTML += createContactCard(contact, i);
  }

  rowDataContainer.innerHTML = contactCardsHTML;
  favoritesListContainer.innerHTML =
    favoritesHTML || '<p class="empty-state">No favorites yet</p>';
  emergencyListContainer.innerHTML =
    emergencyHTML || '<p class="empty-state">No emergency contacts</p>';
  updateStatistics(favoritesCount, emergencyCount);
}

showData();

function deleteItem(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      allContacts.splice(index, 1);
      showData();
      saveContactsToStorage();

      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
      });
    }
  });
}

// Helper function to populate form with contact data
function populateFormWithContact(contact) {
  fullNameInput.value = contact.fullName;
  phoneNumberInput.value = contact.phoneNumber;
  addressInput.value = contact.address;
  emailAddressInput.value = contact.emailAddress;
  groupInput.value = contact.group;
  notesInput.value = contact.notes;
  isEmergencyCheckbox.checked = contact.isEmergency;
  isFavoriteCheckbox.checked = contact.isFavorite;
}

// Helper function to toggle between add and update buttons
function toggleFormMode(isUpdateMode) {
  if (isUpdateMode) {
    updateContactBtn.classList.remove("d-none");
    saveContactBtn.classList.add("d-none");
  } else {
    saveContactBtn.classList.remove("d-none");
    updateContactBtn.classList.add("d-none");
  }
}

function readyToUpdate(index) {
  const contact = allContacts[index];
  populateFormWithContact(contact);
  toggleFormMode(true);
  currentUpdateIndex = index;
}

function updateItem() {
  const updatedContact = getContactDataFromForm();
  allContacts.splice(currentUpdateIndex, 1, updatedContact);

  showData();
  saveContactsToStorage();
  closeModal();
  toggleFormMode(false);

  Swal.fire({
    title: "Good job!",
    text: "You updated the contact!",
    icon: "success",
  });
}

function closeModal() {
  const modalElement = document.getElementById("addContactModal");
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance.hide();
}

function toggleFav(index) {
  allContacts[index].isFavorite = !allContacts[index].isFavorite;
  showData();
  saveContactsToStorage();
}

function toggleEmergency(index) {
  allContacts[index].isEmergency = !allContacts[index].isEmergency;
  showData();
  saveContactsToStorage();
}

function search() {
  const searchTerm = searchInput.value;
  const lowerSearchTerm = searchTerm.toLowerCase();
  let searchResultsHTML = "";

  for (let i = 0; i < allContacts.length; i++) {
    if (
      allContacts[i].fullName.toLowerCase().includes(lowerSearchTerm) ||
      allContacts[i].phoneNumber.toLowerCase().includes(lowerSearchTerm) ||
      allContacts[i].emailAddress.toLowerCase().includes(lowerSearchTerm)
    ) {
      searchResultsHTML += createContactCard(allContacts[i], i);
    }
  }

  rowDataContainer.innerHTML = searchResultsHTML;
}
