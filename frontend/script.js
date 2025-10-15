document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById('board');
  let draggedCard = null;
  let boardData = null; // Store board data globally

  fetch('http://localhost:3000/api/board')
    .then(response => response.json())
    .then(data => {
      boardData = data;
      renderBoard();
    })
    .catch(error => console.error('Error fetching board data:', error));

  function renderBoard() {
    board.innerHTML = ''; // Clear the board

    boardData.listOrder.forEach(listId => {
      const list = boardData.lists[listId];
      const listElement = document.createElement('div');
      listElement.className = 'list';
      listElement.id = list.id;

      listElement.addEventListener('dragover', handleDragOver);
      listElement.addEventListener('drop', handleDrop);

      const listTitle = document.createElement('div');
      listTitle.className = 'list-title';
      listTitle.textContent = list.title;
      listElement.appendChild(listTitle);

      list.cardIds.forEach(cardId => {
        const card = boardData.cards[cardId];
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.id = card.id;
        cardElement.textContent = card.content;
        cardElement.draggable = true;

        cardElement.addEventListener('dragstart', handleDragStart);
        cardElement.addEventListener('dragend', handleDragEnd);
        listElement.appendChild(cardElement);
      });

      board.appendChild(listElement);
    });
  }

  function handleDragStart(e) {
    draggedCard = e.target;
    setTimeout(() => {
      e.target.style.display = 'none';
    }, 0);
  }

  function handleDragEnd(e) {
    draggedCard.style.display = 'block';
    draggedCard = null;
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDrop(e) {
    e.preventDefault();
    const listElement = e.target.closest('.list');
    if (listElement && draggedCard) {
      listElement.appendChild(draggedCard);
      updateBackend();
    }
  }

  function updateBackend() {
    // Reconstruct the board data from the DOM
    const newBoardData = {
      lists: {},
      cards: boardData.cards, // Card content doesn't change, just their order
      listOrder: boardData.listOrder,
    };

    const lists = document.querySelectorAll('.list');
    lists.forEach(listElement => {
      const listId = listElement.id;
      const cardElements = listElement.querySelectorAll('.card');
      const cardIds = Array.from(cardElements).map(card => card.id);

      newBoardData.lists[listId] = {
        ...boardData.lists[listId],
        cardIds: cardIds,
      };
    });

    // Update the global board data
    boardData = newBoardData;

    // Send the new state to the backend
    fetch('http://localhost:3000/api/board', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newBoardData),
    })
    .then(response => response.json())
    .then(data => console.log(data.message))
    .catch(error => console.error('Error updating board:', error));
  }
});