const navMenu = document.getElementById("nav-menu");

navMenu.addEventListener("click", function(event) {
//closest(".menu-item") searches up the DOM tree from the clicked element to find the nearest ancestor (or itself) with the class menu-item.
  let menuItem = event.target.closest(".menu-item");
  if (!menuItem) return;

  let allItems = document.querySelectorAll(".menu-item");

  allItems.forEach(item => {
    if (item !== menuItem) {
      item.classList.remove("active"); 
    }
  });

  menuItem.classList.toggle("active");  //toggle allows clicking the same item twice to deselect it.
});