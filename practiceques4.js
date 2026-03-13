// Select the accordion container and button
let accordion = document.getElementById('accordion');
let addButton = document.getElementById('add-section');
let sectionCount = 2; // Start with 2 sections

accordion.addEventListener('click', (event)=> {
  let header = event.target.closest('h3');  //event.target.tagName === 'H3'
  let content = header.nextElementSibling;

  content.style.display =
    content.style.display === 'block' ? 'none' : 'block';
});

// Dynamically adding new sections
addButton.addEventListener('click',()=> {
  sectionCount++;
  const newItem = document.createElement('div');
  newItem.classList.add('item');
  newItem.innerHTML = `<h3>Section ${sectionCount}</h3>
    <p>Content for section ${sectionCount}</p>
  `;
  accordion.appendChild(newItem);
});