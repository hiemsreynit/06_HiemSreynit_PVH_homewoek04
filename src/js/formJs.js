
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');
const confirmBtn = document.getElementById('confirmBtn');
const overlay = document.getElementById('modalOverlay');


const toggleModal = () => {
  overlay.classList.toggle('hidden');
  overlay.classList.toggle('flex');
};


openBtn.addEventListener('click', toggleModal);
closeBtn.addEventListener('click', toggleModal);
confirmBtn.addEventListener('click', toggleModal);


window.addEventListener('click', (e) => {
  if (e.target === overlay) {
    toggleModal();
  }
});

const getTasks = () => {
  const tasks = Document.createElement('taskName');
  return tasks;
}